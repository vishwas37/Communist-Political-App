import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addGroundReportPost,
  addPostComment,
  createMemberFromSignUp,
  filterCommunityPosts,
  filterDispatches,
  filterEvents,
  generateMembershipId,
  toggleEventRsvp,
  toggleIdInList,
  togglePostSolidarity,
  validateLoginForm,
  validateSignUpStep,
} from './appLogic';
import {
  INITIAL_COMMUNITY_POSTS,
  INITIAL_DISPATCHES,
  INITIAL_EVENTS,
} from '../data/mockData';

test('validateLoginForm rejects empty identifier or short password', () => {
  assert.equal(validateLoginForm('', 'secret123', false).valid, false);
  assert.equal(validateLoginForm('CPIML-KA-2026-04829', '123', false).valid, false);
  assert.equal(validateLoginForm('CPIML-KA-2026-04829', 'secret123', false).valid, true);
  assert.equal(validateLoginForm('9845012345', '', true).valid, true);
});

test('validateSignUpStep enforces step 1 and step 2 constraints', () => {
  const invalidStep1 = validateSignUpStep(1, {
    fullName: 'Al',
    phone: '9845',
    state: 'Karnataka',
    districtUnit: 'Bengaluru District Committee',
    affiliatedOrgs: [],
    password: '',
  });
  assert.equal(invalidStep1.valid, false);

  const validStep1 = validateSignUpStep(1, {
    fullName: 'Meera Nair',
    phone: '9845012345',
    state: 'Karnataka',
    districtUnit: 'Bengaluru District Committee',
    affiliatedOrgs: ['AIPWA'],
    password: '',
  });
  assert.equal(validStep1.valid, true);

  assert.equal(
    validateSignUpStep(2, {
      fullName: 'Meera Nair',
      phone: '9845012345',
      state: 'Karnataka',
      districtUnit: 'Bengaluru District Committee',
      affiliatedOrgs: ['AIPWA'],
      password: '123',
    }).valid,
    false,
  );
});

test('generateMembershipId & createMemberFromSignUp format official ID', () => {
  const id = generateMembershipId('Karnataka', '9845012345');
  assert.match(id, /^CPIML-KA-2026-\d{5}$/);

  const profile = createMemberFromSignUp({
    fullName: 'Raghavendra Rao',
    phone: '9845012345',
    state: 'Karnataka',
    districtUnit: 'Bengaluru District Committee',
    affiliatedOrgs: ['AICCTU', 'AISA'],
    password: 'password123',
  });
  assert.equal(profile.fullName, 'Com. Raghavendra Rao');
  assert.deepEqual(profile.affiliatedOrgs, ['AICCTU', 'AISA']);
});

test('filterDispatches filters by category, bookmarks, and search query', () => {
  const statements = filterDispatches(INITIAL_DISPATCHES, 'STATEMENT', []);
  assert.ok(statements.length >= 2);
  assert.ok(statements.every((d) => d.category === 'STATEMENT'));

  const bookmarked = filterDispatches(INITIAL_DISPATCHES, 'BOOKMARKED', ['disp-02']);
  assert.equal(bookmarked.length, 1);
  assert.equal(bookmarked[0].id, 'disp-02');

  const searched = filterDispatches(INITIAL_DISPATCHES, 'ALL', [], 'MGNREGA');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'disp-02');
});

test('toggleEventRsvp updates attending flag and increments/decrements count', () => {
  const target = INITIAL_EVENTS.find((e) => e.id === 'evt-02')!;
  const initialCount = target.attendeeCount;

  const afterJoin = toggleEventRsvp(INITIAL_EVENTS, 'evt-02');
  const joined = afterJoin.find((e) => e.id === 'evt-02')!;
  assert.equal(joined.attending, true);
  assert.equal(joined.attendeeCount, initialCount + 1);

  const afterCancel = toggleEventRsvp(afterJoin, 'evt-02');
  const cancelled = afterCancel.find((e) => e.id === 'evt-02')!;
  assert.equal(cancelled.attending, false);
  assert.equal(cancelled.attendeeCount, initialCount);
});

test('filterEvents filters by event category and mass org', () => {
  const aisaEvents = filterEvents(INITIAL_EVENTS, 'All', 'AISA');
  assert.equal(aisaEvents.length, 1);
  assert.equal(aisaEvents[0].orgId, 'AISA');

  const rallies = filterEvents(INITIAL_EVENTS, 'Rallies', 'ALL');
  assert.ok(rallies.every((e) => e.category === 'Rallies'));
});

test('community filters, solidarity toggle, ground report submission, and comments work end-to-end', () => {
  const statePosts = filterCommunityPosts(INITIAL_COMMUNITY_POSTS, 'My State', 'Karnataka', null);
  assert.ok(statePosts.length >= 2);
  assert.ok(statePosts.every((p) => p.state === 'Karnataka'));

  const toggled = togglePostSolidarity(INITIAL_COMMUNITY_POSTS, 'post-01');
  assert.equal(toggled[0].hasSolidarity, true);
  assert.equal(toggled[0].solidarityCount, INITIAL_COMMUNITY_POSTS[0].solidarityCount + 1);

  const withReport = addGroundReportPost(toggled, {
    content: 'Evening branch meeting wrapped up in Indiranagar with 32 comrades.',
    authorName: 'Com. Vishwas Srinivas',
    unitBadge: 'Bengaluru District Committee',
    state: 'Karnataka',
    stream: 'My State',
    orgId: 'AICCTU',
  });
  assert.equal(withReport.length, toggled.length + 1);
  assert.equal(withReport[0].authorInitials, 'VS');

  const withComment = addPostComment(
    withReport,
    withReport[0].id,
    'Com. Ananya Deshpande',
    'AISA · Bengaluru Unit',
    'Lal Salaam comrades!',
  );
  assert.equal(withComment[0].comments.length, 1);
  assert.equal(withComment[0].comments[0].content, 'Lal Salaam comrades!');
});

test('toggleIdInList toggles membership cleanly', () => {
  assert.deepEqual(toggleIdInList(['AISA'], 'AICCTU'), ['AISA', 'AICCTU']);
  assert.deepEqual(toggleIdInList(['AISA', 'AICCTU'], 'AISA'), ['AICCTU']);
});
