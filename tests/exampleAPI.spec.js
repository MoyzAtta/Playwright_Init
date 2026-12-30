// @ts-check
import { test, expect } from '@playwright/test';

test('shuffles a new deck', async ({ request }) => {
  const response = await request.get('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const deck = await response.json(); // -> put the entire response body into a variable called deck
  {
    expect(deck.success).toBe(true);  // -> check that the success property is true
    expect(deck.shuffled).toBe(true); // -> check that the shuffled property is true
    expect(deck.remaining).toBe(52);  // -> check that the remaining property is 52
    expect(deck.deck_id).toEqual(expect.any(String));  // -> check that the deck_id property is a string
    
    console.log('Deck Data = ', deck);  // -> log the entire deck object to the console
  }
});