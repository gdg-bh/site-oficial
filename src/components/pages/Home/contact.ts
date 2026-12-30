export const contactEmail = 'gdgbhz@gmail.com';

export function contactLink(subject: string, body = '') {
    const message = body ? '&body=' + encodeURIComponent(body) : '';
    return 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject) + message;
}

export const eventsUrl = 'https://gdg.community.dev/gdg-belo-horizonte/';
