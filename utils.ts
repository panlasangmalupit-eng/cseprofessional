/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

/**
 * Fisher-Yates Shuffle Algorithm
 * Ensures unbiased permutation of array elements.
 */
export const shuffleArray = <T>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

export const getLocalDateStr = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const generateGoogleCalendarLink = (title: string, details: string, dateStr: string) => {
  const date = dateStr.replace(/-/g, '');
  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.append('action', 'TEMPLATE');
  url.searchParams.append('text', title);
  url.searchParams.append('details', details);
  url.searchParams.append('dates', `${date}/${date}`); // All day event
  return url.toString();
};

export const downloadICSFile = (schedule: Record<string, 'EXAM' | 'REVIEW'>, userName?: string) => {
  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CSE Reviewer//CSE PROFESSIONAL//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  Object.entries(schedule).forEach(([dateStr, type]) => {
    const date = dateStr.replace(/-/g, '');
    const title = type === 'EXAM' ? '🎯 Civil Service Exam' : '📚 CSE Review Session';
    const description = type === 'EXAM' 
      ? `Big Day! Good luck with your Civil Service Exam!${userName ? ` - ${userName}` : ''}`
      : `Scheduled review session for the Civil Service Exam.${userName ? ` Student: ${userName}` : ''}`;
    
    icsContent.push(
      'BEGIN:VEVENT',
      `DTSTART;VALUE=DATE:${date}`,
      `DTEND;VALUE=DATE:${date}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      'STATUS:CONFIRMED',
      'TRANSP:TRANSPARENT', // Show as "Free" so it doesn't block work calendar, or OPAQUE for "Busy"
      'END:VEVENT'
    );
  });

  icsContent.push('END:VCALENDAR');

  const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'cse-schedule.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
