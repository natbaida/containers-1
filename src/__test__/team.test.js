import Team from '../team.js';
import Character from '../character.js';

describe('Team class', () => {
  test('add() should add a new character', () => {
    const team = new Team();
    const hero = new Character('Лучник');
    team.add(hero);
    expect(team.members.has(hero)).toBe(true);
  });

  test('add() should throw an error when adding duplicate', () => {
    const team = new Team();
    const hero = new Character('Маг');
    team.add(hero);
    expect(() => team.add(hero)).toThrow('Уже в команде');
  });

  test('addAll() should add multiple characters', () => {
    const team = new Team();
    const h1 = new Character('Мечник');
    const h2 = new Character('Друид');
    team.addAll(h1, h2);

    expect(team.members.has(h1)).toBe(true);
    expect(team.members.has(h2)).toBe(true);
  });

  test('addAll() should ignore duplicates without throwing', () => {
    const team = new Team();
    const h1 = new Character('Воин');

    expect(() => team.addAll(h1, h1, h1)).not.toThrow();
    expect(team.members.size).toBe(1);
  });

  test('toArray() should convert set to array', () => {
    const team = new Team();
    const h1 = new Character('Рыцарь');
    const h2 = new Character('Паладин');

    team.addAll(h1, h2);
    const arr = team.toArray();

    expect(Array.isArray(arr)).toBe(true);
    expect(arr).toContain(h1);
    expect(arr).toContain(h2);
  });
});