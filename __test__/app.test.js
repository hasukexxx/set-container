import Team from '../src/app';

const char1 = { name: 'Alice' };
const char2 = { name: 'Bob' };

test('add добавляет персонажа', () => {
  const team = new Team();
  team.add(char1);
  expect(team.toArray()).toEqual([char1]);
});

test('ошибка при дублировании', () => {
  const team = new Team();
  team.add(char1);
  expect(() => team.add(char1)).toThrow('Такой персонаж уже есть в команде!');
});

test('addAll добавляет несколько персонажей', () => {
  const team = new Team();
  team.addAll(char1, char2, char1);
  expect(team.toArray()).toHaveLength(2);
  expect(team.toArray()).toContain(char1);
  expect(team.toArray()).toContain(char2);
});

test('toArray возвращает массив', () => {
  const team = new Team();
  expect(team.toArray()).toEqual([]);
  team.add(char1);
  expect(Array.isArray(team.toArray())).toBe(true);
});
