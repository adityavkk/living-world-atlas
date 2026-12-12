// The collapsed phone journal pairs the same previous/next actions as a visit
// with a native chooser that can show every landmark's full name.
export function phoneLandmarks(landmarks, escapeHtml) {
  if (landmarks.length < 2) return '';
  const step = (dir, label, path) => `
    <button type="button" data-place-step="${dir}" aria-label="${label}">
      <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>
    </button>`;
  return `<div class="journal-places">
    ${step(-1, 'Previous landmark', 'm13 4-6 6 6 6')}
    <label>All ${landmarks.length} landmarks
      <select aria-label="Choose a landmark">
        <option disabled selected value="">Choose a landmark</option>
        ${landmarks.map((lm,i) => `<option value="${i}">${escapeHtml(lm.name)}</option>`).join('')}
      </select>
    </label>
    ${step(1, 'Next landmark', 'm7 4 6 6-6 6')}
  </div>`;
}

export function bindJournalPlaces(panel, count, current, select) {
  const picker = panel.querySelector('.journal-places select');
  picker?.addEventListener('change', () => {
    if (!picker.value) return;
    const index = Number(picker.value);
    picker.value = '';
    select(index);
  });
  panel.querySelectorAll('[data-place-step]').forEach(button => {
    button.addEventListener('click', () => select((current() + Number(button.dataset.placeStep) + count) % count));
  });
  panel.querySelectorAll('[data-landmark-index]').forEach(button => {
    button.addEventListener('click', () => select(Number(button.dataset.landmarkIndex)));
  });
}
