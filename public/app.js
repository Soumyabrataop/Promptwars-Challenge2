const quickOptionsEl = document.getElementById('quick-options');
const messagesEl = document.getElementById('messages');
const formEl = document.getElementById('guide-form');
const questionEl = document.getElementById('question');
const locationEl = document.getElementById('location');

const quickOptions = [
  { id: 'location', label: 'Location' },
  { id: 'registration', label: 'Register / Check Vote' },
  { id: 'firstTime', label: 'First-Time Voting' },
  { id: 'method', label: 'Voting Method' },
];

function renderQuickOptions() {
  quickOptions.forEach(option => {
    const button = document.createElement('button');
    button.className = 'option-button';
    button.type = 'button';
    button.textContent = option.label;
    button.addEventListener('click', () => submitQuestion(option.label, option.id));
    quickOptionsEl.appendChild(button);
  });
}

function addUserMessage(text) {
  const message = document.createElement('article');
  message.className = 'message user';
  message.textContent = text;
  messagesEl.appendChild(message);
  scrollToBottom();
}

function addStatus(text) {
  const status = document.createElement('div');
  status.className = 'status';
  status.textContent = text;
  messagesEl.appendChild(status);
  scrollToBottom();
  return status;
}

function createList(title, items, className = '') {
  const wrapper = document.createElement('div');
  const heading = document.createElement('h4');
  heading.className = 'message-section-title';
  heading.textContent = title;
  const list = document.createElement('ul');
  if (className) list.className = className;

  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });

  wrapper.appendChild(heading);
  wrapper.appendChild(list);
  return wrapper;
}

function addAssistantMessage(data) {
  const message = document.createElement('article');
  message.className = 'message assistant';

  const title = document.createElement('h3');
  title.textContent = data.title;

  const explanation = document.createElement('p');
  explanation.textContent = data.error ? `${data.error} ${data.explanation}` : data.explanation;

  message.appendChild(title);
  message.appendChild(explanation);
  message.appendChild(createList('Timeline', data.timeline));
  message.appendChild(createList('Checklist', data.checklist));
  message.appendChild(createList('Warnings', data.warnings, 'warning-list'));
  message.appendChild(createList('Next steps', data.nextSteps));

  const followUp = document.createElement('p');
  followUp.textContent = data.followUp;
  message.appendChild(followUp);

  messagesEl.appendChild(message);
  scrollToBottom();
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function submitQuestion(inputText, topic = '') {
  const question = inputText || questionEl.value.trim();
  const location = locationEl.value.trim();

  if (!question && !location) return;

  addUserMessage(question || `Help for ${location}`);
  const status = addStatus('Loading guidance...');

  try {
    const response = await fetch('/api/guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic,
        message: question,
        location,
      }),
    });

    const data = await response.json();
    status.remove();
    addAssistantMessage(data);
  } catch (error) {
    status.remove();
    addAssistantMessage({
      title: 'Error',
      explanation: 'Something went wrong while loading election guidance. Please try again.',
      timeline: ['Try sending the question again in a moment.'],
      checklist: ['Check that the server is running.', 'Retry your question.'],
      warnings: ['Your last request may not have been processed.'],
      nextSteps: ['Refresh the page or restart the local server.'],
      followUp: 'Need more help? Try another question once the app is available.',
    });
  }

  questionEl.value = '';
}

formEl.addEventListener('submit', event => {
  event.preventDefault();
  submitQuestion();
});

renderQuickOptions();
addAssistantMessage({
  title: 'Welcome',
  explanation: 'Choose a help option or ask a question about where to vote, registration, first-time voting, or how to vote.',
  timeline: ['Start by choosing one of the main help options.'],
  checklist: ['Ask a question.', 'Optionally add your state or county.'],
  warnings: ['Always confirm final election rules with official local sources.'],
  nextSteps: ['Pick one of the options on the left to begin.'],
  followUp: 'Need more help? Ask your first election question.',
});
