
const get = (object, path, defaultValue) => {
  if (object == null || path == null) {
    return defaultValue;
  }
  const keys = Array.isArray(path) ? path : parsePath(path);
  
  let result = object;
  
  // Проходим по всем ключам пути
  for (const key of keys) {
    if (result == null) {
      return defaultValue;
    }
    
    // Используем квадратные скобки для доступа к свойству
    // чтобы работать с обычными свойствами и числовыми индексами массивов
    result = result[key];
    
    // Если значение undefined, возвращаем значение по умолчанию
    if (result === undefined) {
      return defaultValue;
    }
  }
  
  return result === undefined ? defaultValue : result;
}

/**
 * Преобразует строку пути в массив ключей
 * @param {string} path - Строка пути (например: 'a.b[0].c')
 * @returns {Array} Массив ключей
 */
function parsePath(path) {
  if (typeof path !== 'string') {
    return [];
  }
  
  const result = [];
  let current = '';
  let inBrackets = false;
  
  for (let i = 0; i < path.length; i++) {
    const char = path[i];
    
    if (char === '[' && !inBrackets) {
      // Начало квадратных скобок
      if (current) {
        result.push(current);
        current = '';
      }
      inBrackets = true;
    } else if (char === ']' && inBrackets) {
      // Конец квадратных скобок
      if (current) {
        result.push(current);
        current = '';
      }
      inBrackets = false;
    } else if (char === '.' && !inBrackets) {
      // Точка вне квадратных скобок
      if (current) {
        result.push(current);
        current = '';
      }
    } else {
      // Обычный символ
      current += char;
    }
  }
  
  // Добавляем последний ключ
  if (current) {
    result.push(current);
  }
  
  return result;
}

export default get;