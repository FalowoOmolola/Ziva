export function whatsappDigits(value = '') {
  return String(value).replace(/\D/g, '')
}

export function whatsappLink(phone, message) {
  const digits = whatsappDigits(phone)
  if (!digits) return ''
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function appointmentMessage(appointment) {
  const status = String(appointment.status || 'pending').toLowerCase()
  const statusText = status === 'confirmed'
    ? `your appointment for ${appointment.date} is confirmed`
    : status === 'cancelled'
      ? `we're unable to keep the appointment for ${appointment.date}. Please reply so we can help reschedule`
      : status === 'completed'
        ? 'your appointment is marked as completed'
        : `your appointment request for ${appointment.date} is currently ${status}`

  return `Hi ${appointment.customer || 'there'}, this is Ziva Petstore. ${statusText}.\n\nPet: ${appointment.pet}\nService: ${appointment.service}\n\nPlease reply here if you have any questions. 💚`
}
