/** Приводит ввод к виду +7 (XXX) XXX-XX-XX. */
export function formatPhone(value: string): string {
    let digits = value.replace(/\D/g, '');

    // 10 цифр без «+» — это номер без кода страны, например вставленный 9089397801
    const hasCountryCode = value.startsWith('+') || digits.length !== 10;
    if (hasCountryCode && /^[78]/.test(digits)) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 10);

    if (digits.length === 0) {
        // набрали только 7 или 8 — показываем начало маски, при стирании очищаем поле
        return /^\+?[78]$/.test(value) ? '+7 (' : '';
    }

    let result = '+7 (' + digits.slice(0, 3);
    if (digits.length > 3) result += ') ' + digits.slice(3, 6);
    if (digits.length > 6) result += '-' + digits.slice(6, 8);
    if (digits.length > 8) result += '-' + digits.slice(8);
    return result;
}

/** Пустое поле или полный номер из 11 цифр. */
export function isPhoneValid(phone: string): boolean {
    return phone.length === 0 || phone.replace(/\D/g, '').length === 11;
}
