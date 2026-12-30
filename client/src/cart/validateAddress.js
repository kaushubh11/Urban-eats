// Returns the cleaned details and a message for each field that needs fixing.
export function validateAddress(input) {
  const details = Object.fromEntries(Object.entries(input).map(([name, value]) => [name, value.trim()]))
  details.phone = details.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)(?=\d{10}$)/, '')
  details.pin = details.pin.replace(/\s/g, '')

  const errors = {}
  if (!details.name) errors.name = 'Enter your name.'
  if (!/^[6-9]\d{9}$/.test(details.phone)) errors.phone = 'Enter a 10-digit mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) errors.email = 'Enter an email like name@example.com.'
  if (!details.address) errors.address = 'Enter your house number and street.'
  if (!/^6\d{5}$/.test(details.pin)) errors.pin = 'Enter a 6-digit Tamil Nadu PIN code.'
  return { details, errors }
}
