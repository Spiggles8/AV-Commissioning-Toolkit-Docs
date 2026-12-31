'use strict';
const topics = [
  ['network','Network','#00867b','M8 3h8v6H8z M12 9v4 M5 16v-3h14v3 M2 16h6v5H2z M16 16h6v5h-6z',
   'Choose the adapter connected to the room equipment. Compare its IPv4 settings with a saved preset before choosing <b>Apply</b>. Switching between DHCP and a static address can interrupt the connection.', 'Network adapters and static IPv4 configuration'],
  ['tools','Tools','#00867b','M3 12h4l3-8 4 16 3-8h4',
   'Ping a device, trace a route or look up a hostname. Windows chooses the route. In this example the conference display at <code>192.0.2.20</code> replied to all four pings.', 'Ping results for the conference display'],
  ['network-scan','Network Scan','#00867b','M3 8V3h5 M16 3h5v5 M3 16v5h5 M16 21h5v-5 M3 12h18 M9 8h6',
   'Choose the adapter subnet or a custom range to list responding devices. Results include hostnames and manufacturers when available. Only scan networks you’re authorized to test.', 'Network Scan results for six sample devices'],
  ['audio','Audio','#b64c81','M3 10v4 M7 6v12 M12 3v18 M17 7v10 M21 10v4',
   'Select a microphone and speaker output, watch the meters and mute either device. Start with the volume low and play a short test tone. Choose <b>Continuous</b> to keep playing until you select <b>Stop</b>.','Microphone, speaker and test tone controls'],
  ['video','Video','#7853c1','M3 4h18v13H3z M12 17v3 M8 21h8',
   'Use <b>Identify outputs</b> to match each numbered screen to a physical display. Drag the displays into position and check the active signal and refresh rate. Use color bars and the edge border to spot overscan.', 'Display layout, signal and refresh rate'],
  ['camera','Camera','#af6805','M2 6h13v12H2z M15 10l7-4v12l-7-4z',
   'Check the model and driver details, then select <b>Start preview</b> to inspect framing and stream health. Record an MP4 with the Windows default microphone and optionally add the local date and time.', 'Camera details, framing grid and recording options'],
  ['bluetooth--usb','Bluetooth / USB','#196fc4','M6 6l12 12-6 4V2l6 4L6 18',
   'Select a supported paired speaker or headset. Choose <b>Disconnect</b> and wait for <b>Paired but not connected</b>. Choose <b>Connect</b> to reconnect. Check the activity log for the audio output and, if available, microphone input to become active.</p><p>Both buttons keep the pairing. Use <b>Remove device</b> only to forget it. The list refreshes every eight seconds while the Bluetooth tab is visible.</p><p>If you see “Unable to cast object” when connecting or disconnecting, <a href="#install">upgrade to 0.3.9</a>. Reopen the toolkit from Start and check the version in the title bar.'],
  ['settings','Settings','#536781','M4 7h3m4 0h9M4 17h9m4 0h3 M7 4h4v6H7z M13 14h4v6h-4z',
   'Open <b>Settings</b> in the upper-right corner to change themes, manage storage or adjust preferences. Turn on <b>Read-only mode</b> to inspect equipment without changing device settings.', 'Appearance, privacy, storage and logging preferences'],
  ['activity-log','Activity log','#536781','M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
   'Use the timestamps and color-coded categories to trace connections, warnings and errors. Drag the divider for more space or export the log for a service report. Review exports for identifying details before sharing.', 'Activity log with sample events']
];

function screenshots(label, images) {
  const panel = document.createElement('details');
  panel.className = 'extra';
  panel.innerHTML = '<summary>' + label + '</summary>';
  for (const [file, description] of images) {
    const link = document.createElement('a');
    link.href = 'screenshots/' + file + '.png?v=0.3.9';
    link.target = '_blank';
    link.rel = 'noopener';
    const image = new Image();
    image.loading = 'lazy';
    image.alt = description + ' (open full size)';
    image.src = link.href;
    link.append(image);
    panel.append(link);
  }
  return panel;
}

for (const [id, title, color, path, copy, alt] of topics) {
  const link = document.createElement('a');
  link.href = '#' + id;
  link.textContent = title;
  document.querySelector('#topics').append(link);
  const item = document.createElement('details');
  item.id = id;
  item.className = 'topic';
  item.innerHTML = '<summary><svg aria-hidden="true" viewBox="0 0 24 24" stroke="' + color +
    '"><path d="' + path + '"/></svg>' + title + '</summary><p>' + copy + '</p>';
  if (id === 'bluetooth--usb') {
    item.append(screenshots('Compare Bluetooth screenshots', [
      ['bluetooth','Connect a paired speaker'], ['bluetooth-disconnect','Disconnect a connected speaker']
    ]));
    item.insertAdjacentHTML('beforeend','<p>Switch to <b>USB devices</b> to identify equipment by category or hub. Select a device to inspect its driver and port or reset its connection on supported hardware.</p>');
    item.append(screenshots('View USB screenshot', [['usb','USB device categories, hub and port']]));
  } else item.append(screenshots('View screenshot', [[id,alt]]));
  document.querySelector('#sections').append(item);
}

const contents = document.querySelector('#contents');
const tour = document.querySelector('#tour');
const chapters = [...document.querySelectorAll('.chapter')];
const sections = [...document.querySelectorAll('.topic')];
const compact = matchMedia('(max-width: 780px)');
contents.open = !compact.matches;

function closePanel(panel) {
  panel.querySelectorAll('details[open]').forEach(child => child.open = false);
  panel.open = false;
}

function highlight(id) {
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}

function focusPanel(panel) {
  panel.querySelector('summary').focus({preventScroll:true});
  if (panel === contents) window.scrollTo(0,0);
  else panel.scrollIntoView({block:'start'});
}

function jump(id) {
  const target = document.getElementById(id);
  if (!target || !target.matches('details')) return;
  const parent = target.closest('.chapter');
  for (const chapter of chapters) if (chapter !== parent) closePanel(chapter);
  for (const section of sections) if (section !== target) closePanel(section);
  if (parent) parent.open = true;
  if (compact.matches) contents.open = false;
  target.open = true;
  highlight(id);
  focusPanel(target);
}

for (const panel of [...chapters, ...sections]) {
  const row = document.createElement('div');
  row.className = 'actions';
  row.innerHTML = '<a href="#contents">↑ Back to top</a><button type="button">Collapse and reset</button>';
  panel.append(row);
  row.querySelector('button').addEventListener('click', () => {
    closePanel(panel);
    const parentId = panel.classList.contains('topic') ? 'tour' : '';
    history.replaceState(null,'',parentId ? '#tour' : '#');
    highlight(parentId);
    focusPanel(panel);
  });
  panel.addEventListener('toggle', () => {
    if (!panel.open) panel.querySelectorAll('details[open]').forEach(child => child.open = false);
    else {
      const peers = panel.classList.contains('topic') ? sections : chapters;
      for (const other of peers) if (other !== panel && other.open) closePanel(other);
    }
    const active = sections.find(s=>s.open) || chapters.find(c=>c.open);
    highlight(active?.id);
  });
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null,'',link.hash);
  jump(link.hash.slice(1));
});
window.addEventListener('popstate', () => jump(location.hash.slice(1) || 'tour'));
if (location.hash) jump(location.hash.slice(1));
else highlight('tour');
