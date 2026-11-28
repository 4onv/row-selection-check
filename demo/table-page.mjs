// All records are synthetic. The preview performs no bulk operation.
export function tablePage(mode) {
  if (!['broken', 'fixed'].includes(mode)) throw new TypeError('Invalid fixture mode');
  return `<!doctype html>
<html lang="en"><meta charset="utf-8">
<title>Synthetic document selection</title>
<h1>Synthetic document selection</h1>
<button type="button" id="sort">Sort by title</button>
<label>Region <select><option value="all">All regions</option><option value="west">West</option><option value="empty">No records</option></select></label>
<button type="button" id="previous">Previous page</button>
<button type="button" id="next">Next page</button>
<button type="button" id="clear">Clear selection</button>
<p id="page" aria-live="polite"></p>
<table aria-label="Documents"><thead><tr><th>Selected</th><th>ID</th><th>Title</th><th>Region</th></tr></thead><tbody></tbody></table>
<p role="status"></p>
<ul aria-label="Bulk action preview"></ul>
<script>
  const mode = ${JSON.stringify(mode)};
  const data = [
    { id: 'doc-101', title: 'Northwind', region: 'east' },
    { id: 'doc-205', title: 'Atlas', region: 'east' },
    { id: 'doc-502', title: 'Northwind', region: 'west' },
    { id: 'doc-710', title: 'Zephyr', region: 'west' },
  ];
  const selected = new Set();
  const body = document.querySelector('tbody');
  const region = document.querySelector('select');
  const preview = document.querySelector('ul');
  const sort = document.getElementById('sort');
  const next = document.getElementById('next');
  const previous = document.getElementById('previous');
  let page = 0;
  let sorted = false;
  const pageSize = 2;

  function render() {
    const rows = data.filter(record => region.value === 'all' || record.region === region.value);
    if (sorted) rows.sort((left, right) => left.title.localeCompare(right.title) || left.id.localeCompare(right.id));
    const visible = rows.slice(page * pageSize, (page + 1) * pageSize);
    body.replaceChildren();
    const visibleSelected = [];
    for (const [index, record] of visible.entries()) {
      const key = mode === 'broken' ? index : record.id;
      const row = body.insertRow();
      row.dataset.recordId = record.id;
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('aria-label', 'Select ' + record.id);
      checkbox.checked = selected.has(key);
      if (checkbox.checked) visibleSelected.push(record.id);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) selected.add(key);
        else selected.delete(key);
        render();
      });
      row.insertCell().append(checkbox);
      for (const value of [record.id, record.title, record.region]) row.insertCell().textContent = value;
    }
    const actionIds = mode === 'broken' ? visibleSelected : [...selected];
    preview.replaceChildren(...[...actionIds].sort().map(id => {
      const item = document.createElement('li');
      item.textContent = id;
      return item;
    }));
    document.querySelector('[role=status]').textContent =
      selected.size + ' selected, ' + (selected.size - visibleSelected.length) + ' hidden';
    document.getElementById('page').textContent = 'Page ' + (page + 1);
    next.disabled = (page + 1) * pageSize >= rows.length;
    previous.disabled = page === 0;
    sort.setAttribute('aria-pressed', String(sorted));
  }

  sort.addEventListener('click', () => { sorted = !sorted; page = 0; render(); });
  next.addEventListener('click', () => { page++; render(); });
  previous.addEventListener('click', () => { page--; render(); });
  region.addEventListener('change', () => { page = 0; render(); });
  document.getElementById('clear').addEventListener('click', () => { selected.clear(); render(); });
  render();
</script></html>`;
}
