import { t } from './i18n';
import { sideName } from './report-model';
import type { DebateRecord, ReportModel } from './report-model';
import type { Answer } from './progress';

const labels = {original:'Original five',new:'New four',all:'All nine'} as const;

export function roundHistory(item: DebateRecord, answer: Answer) {
  return [0,1,2].flatMap(index => {
    const choice = answer.roundChoices?.[index];
    return choice ? [`<li><span>${t('Round {number}', {number:index+1})}</span> ${sideName(item,choice)}</li>`] : [];
  }).join('');
}
const outlook = (model: ReportModel) => t('{changed} of {total} final judgments differed from the initial choice.',
  {changed:model.changed,total:model.finished.length});

export function reportContents(model: ReportModel, intro: readonly string[], allowExtension: boolean) {
  const classic = model.scope === 'original';
  const scopes = allowExtension ? Object.entries(labels) : [['original',labels.original]];
  return `<div class="report-scope" role="group" aria-label="Choose a report">${scopes.map(([id,label]) =>
    `<button data-action="report-scope" data-value="${id}" aria-pressed="${id === model.scope}">${label}</button>`).join('')}</div>
    ${!allowExtension ? '<p class="muted report-permission">Four additional confrontations are available with Part Three permission.</p>' : ''}
    <ol class="report-list">${model.items.map(({item,answer}) => {
      const history = answer ? roundHistory(item,answer) : '';
      return `<li><a href="#/debate/${item.id}">${item.title} ↗</a><div>
        ${answer ? `<small>${t('Initial · {choice}',{choice:t(sideName(item,answer.initial))})}</small>` : ''}
        ${history ? `<ol class="round-history" aria-label="Round choices">${history}</ol>` : ''}
        ${answer?.final ? `<strong>${classic ? sideName(item,answer.final) : t('Final · {choice}',{choice:t(sideName(item,answer.final))})}</strong>` : '<small>Awaiting judgment</small>'}
      </div></li>`;
    }).join('')}</ol>
    ${model.ready ? `
      ${classic ? `<section class="report-reading"><h2>Tensions across your choices</h2>${intro.map(value => `<p>${value}</p>`).join('')}</section>`
        : `<section class="report-reading report-extended"><p class="overline">Qualitative reading</p><h2>Judgment trail</h2>
          <dl>${model.themes.map(theme => `<div><dt>${theme.label}</dt><dd><ul>${theme.choices.map(({item,final}) =>
            `<li>${item.title} · ${sideName(item,final)}</li>`).join('')}</ul></dd></div>`).join('')}
            <div><dt>Reconsidering a judgment</dt><dd>${outlook(model)}</dd></div></dl>
          <details class="graph-description"><summary>How this reading works</summary><p>Each theme lists the debates assigned to it and their final judgments. A change compares the initial and final answers. Missing round choices stay unrecorded. This is a reading of choices in fictional dilemmas, without a psychological or political score.</p></details></section>`}
      <div class="actions"><button class="primary" data-action="download">Download report as PNG</button><a class="quiet" href="#/debates">Revisit the debates</a></div>
      <p id="export-status" class="muted" role="status"></p>
      ${classic ? '<p class="closing-question report-closing">You were looking for a hero.<br>Who taught you to look for one?</p>' : ''}
    ` : '<p class="muted">Complete the selected confrontations to generate this report.</p><a class="primary" href="#/debates">Return to the confrontations</a>'}
    <div class="reset-row"><button data-action="reset">Reset saved progress</button></div>`;
}

type Draft = {text:string; y:number; size:number; color:string; font?:string};
const canvasInk = '#fff0d6';
const canvasGold = '#ddba89';
const canvasText = '#eddbbd';
const methods = 'Each theme lists the debates assigned to it and their final judgments. A change compares the initial and final answers. Missing round choices stay unrecorded. This is a reading of choices in fictional dilemmas, without a psychological or political score.';

function createDraft(ctx: CanvasRenderingContext2D, model: ReportModel, findings: readonly string[]) {
  let y = 93;
  const rows: Draft[] = [];
  const classic = model.scope === 'original';
  const add = (text: string, size: number, color = canvasInk, font = 'Georgia', gap = 9) => {
    ctx.font = `${size}px ${font}`;
    let line = '';
    for (const word of text.split(/\s+/)) {
      const next = line ? line + ' ' + word : word;
      if (line && ctx.measureText(next).width > 1003) {
        rows.push({text:line,y,size,color,font}); y += size * 1.24; line = word;
      } else line = next;
    }
    if (line) { rows.push({text:line,y,size,color,font}); y += size * 1.24; }
    y += gap;
  };
  add(t('DUNE   /   THE ARCHITECTURE OF POWER'),22,canvasGold,'monospace',24);
  add(t('Your Political Philosophy'),classic ? 61 : 66,canvasInk,'Georgia',14);
  if (!classic) add(t(labels[model.scope]).toUpperCase(),23,canvasGold,'monospace',22);
  for (const choice of model.finished) {
    const {item,initial,final,rounds} = choice;
    add(t(item.title),classic ? 30 : 32,canvasInk,'Georgia',3);
    add(`${t('Initial · {choice}',{choice:t(sideName(item,initial))})}  →  ${t('Final · {choice}',{choice:t(sideName(item,final))})}`,
      classic ? 24 : 25,canvasText);
    if (!classic) {
      const roundsText = rounds.map((side,i) =>
        `${t('Round {number}',{number:i+1})}: ${side ? t(sideName(item,side)) : t('No round choice recorded')}`);
      add(roundsText.join('   ·   '),22,canvasText,'Georgia',12);
      add(t(final === 'both' ? 'Final judgment holds both views' : initial === final ? 'Initial position retained' : 'Final judgment differs'),
        18,canvasGold,'monospace',19);
    } else y += 14;
  }
  if (classic) {
    add(t('Tensions across your choices'),36,canvasInk,'Georgia',12);
    for (const value of findings) add(t(value),25,canvasText,'Georgia',12);
    add(t('Five fictional confrontations · A record of choices made in this atlas'),20,canvasGold,'monospace');
  } else {
    add(t('Qualitative reading'),40,canvasInk,'Georgia',18);
    for (const theme of model.themes) {
      add(t(theme.label),28,canvasInk,'Georgia',5);
      add(theme.choices.map(({item,final}) => `${t(item.title)} · ${t(sideName(item,final))}`).join('  /  '),23,canvasText,'Georgia',14);
    }
    add(outlook(model),23,canvasGold,'Georgia',14);
    add(t(methods),21,canvasText,'Georgia',12);
  }
  return {rows, height:classic ? Math.max(1380,Math.ceil(y+64)) : Math.ceil(y+74)};
}

export function downloadReport(model: ReportModel, findings: readonly string[]) {
  if (!model.ready) return;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const draft = createDraft(ctx,model,findings);
  canvas.height = draft.height;
  ctx.fillStyle = '#171412'; ctx.fillRect(0,0,1200,canvas.height);
  ctx.strokeStyle = '#9b7955'; ctx.strokeRect(44,40,1112,canvas.height-80);
  ctx.strokeStyle = '#5c4936'; ctx.strokeRect(53,49,1094,canvas.height-98);
  for (const row of draft.rows) {
    ctx.fillStyle = row.color;
    ctx.font = `${row.size}px ${row.font ?? 'Georgia'}`;
    ctx.fillText(row.text,94,row.y);
  }
  canvas.toBlob(blob => {
    const status = document.getElementById('export-status');
    if (!blob) { if (status) status.textContent = t('Could not produce the image. Please try again.'); return; }
    const url = URL.createObjectURL(blob);
    const anchor = Object.assign(document.createElement('a'), {href:url,download: model.scope === 'original' ?
      'dune-political-philosophy.png' : `dune-cost-of-prescience-${model.scope}.png`});
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    if (status) status.textContent = t('Report image prepared.');
  },'image/png');
}
