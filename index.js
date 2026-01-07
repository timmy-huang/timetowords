// expecting time to be a string in the format like '8:15' or '12:30'
function convertTimeToWords (time) {
  const numberToWord = {
    0: 'twelve',

    1: 'one',

    2: 'two',

    3: 'three',

    4: 'four',

    5: 'five',

    6: 'six',

    7: 'seven',

    8: 'eight',

    9: 'nine',

    10: 'ten',

    11: 'eleven',

    12: 'twelve',

    13: 'thirteen',

    14: 'fourteen',

    15: 'quarter',

    16: 'sixteen',

    17: 'seventeen',

    18: 'eighteen',

    19: 'nineteen',

    20: 'twenty',

    21: 'twenty one',

    22: 'twenty two',

    23: 'twenty three',

    24: 'twenty four',

    25: 'twenty five',

    26: 'twenty six',

    27: 'twenty seven',

    28: 'twenty eight',

    29: 'twenty nine',

    30: 'half',
  };

  const [hour, minutes] = time.split(':');
  const hourAsNum = parseInt(hour);
  const minutesAsNum = parseInt(minutes);

  // Midnight / midday case
  if (time === '0:00') {
    return 'midnight';
  }

  if (time === '12:00') {
    return 'midday';
  }

  // On the hour
  if (minutes === '00') {
    return `${numberToWord[hour]} o'clock`;
  }

  // x past hour
  if (minutesAsNum <= 30) {
    return `${numberToWord[minutes]} past ${numberToWord[hour]}`;
  } // x to hour
  return `${numberToWord[60 - minutes]} to ${numberToWord[((hourAsNum + 1) % 12).toString()]}`;
}

module.exports = { convertTimeToWords };

// console.log(convertTimeToWords("2:00"));
