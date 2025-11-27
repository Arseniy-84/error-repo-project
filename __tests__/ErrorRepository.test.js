import ErrorRepository from '../src/js/ErrorRepository';

test('should return error description for existing code', () => {
  const errorRepo = new ErrorRepository();
  errorRepo.addError(404, 'Not Found');
  errorRepo.addError(500, 'Internal Server Error');

  expect(errorRepo.translate(404)).toBe('Not Found');
  expect(errorRepo.translate(500)).toBe('Internal Server Error');
});

test('should return "Unknown error" for non-existing code', () => {
  const errorRepo = new ErrorRepository();
  errorRepo.addError(404, 'Not Found');

  expect(errorRepo.translate(403)).toBe('Unknown error');
  expect(errorRepo.translate(999)).toBe('Unknown error');
});

test('should handle empty repository', () => {
  const errorRepo = new ErrorRepository();

  expect(errorRepo.translate(404)).toBe('Unknown error');
});

test('should overwrite existing error code', () => {
  const errorRepo = new ErrorRepository();
  errorRepo.addError(404, 'Not Found');
  errorRepo.addError(404, 'Resource Not Found');

  expect(errorRepo.translate(404)).toBe('Resource Not Found');
});