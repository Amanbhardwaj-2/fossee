// Simple smoke test - just verify the app can be imported
test('app imports without error', () => {
  expect(() => {
    const App = require('./App').default;
    // Just check that it's a function/component
    expect(typeof App).toBe('function');
  }).not.toThrow();
});
