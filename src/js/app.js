import ErrorRepository from './ErrorRepository.js';

// Демонстрация работы класса
const errorRepo = new ErrorRepository();
errorRepo.addError(404, 'Not Found');
errorRepo.addError(500, 'Internal Server Error');
errorRepo.addError(403, 'Forbidden');

console.log('Error 404:', errorRepo.translate(404));
console.log('Error 500:', errorRepo.translate(500));
console.log('Error 999:', errorRepo.translate(999)); // Unknown error

export default errorRepo;