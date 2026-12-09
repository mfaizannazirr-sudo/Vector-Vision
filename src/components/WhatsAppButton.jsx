import { motion, useReducedMotion } from 'framer-motion'

// Your number in international format: country code + number, digits only.
// Pakistan example: 0300 1234567  ->  923001234567
const PHONE = '+923000440490'
const MESSAGE = 'Hi Vector Vision, I would like a quote.'

// Desktop behaviour:
//   'web'  = always open WhatsApp Web (most reliable, no app needed)
//   'auto' = try the desktop app first, fall back to WhatsApp Web
const DESKTOP_MODE = 'web'

const text = encodeURIComponent(MESSAGE)
const MOBILE_URL = `https://wa.me/${PHONE}?text=${text}`
const WEB_URL = `https://web.whatsapp.com/send?phone=${PHONE}&text=${text}`
const APP_URL = `whatsapp://send?phone=${PHONE}&text=${text}`

const isMobileDevice = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

export default function WhatsAppButton() {
  const reduce = useReducedMotion()

  const handleClick = (e) => {
    // Phones: let the normal link open the WhatsApp app (or the store)
    if (isMobileDevice()) return

    e.preventDefault()

    if (DESKTOP_MODE === 'web') {
      window.open(WEB_URL, '_blank', 'noopener,noreferrer')
      return
    }

    // 'auto': try the desktop app, open WhatsApp Web if nothing happened
    let appOpened = false
    const markOpened = () => {
      appOpened = true
    }
    const onVisibility = () => {
      if (document.hidden) appOpened = true
    }
    window.addEventListener('blur', markOpened)
    document.addEventListener('visibilitychange', onVisibility)

    window.location.href = APP_URL

    window.setTimeout(() => {
      window.removeEventListener('blur', markOpened)
      document.removeEventListener('visibilitychange', onVisibility)
      if (!appOpened) window.open(WEB_URL, '_blank', 'noopener,noreferrer')
    }, 1500)
  }

  return (
    <motion.a
      href={MOBILE_URL}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vector Vision on WhatsApp"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-24 right-4 z-[65] lg:bottom-6 lg:right-6"
    >
      {/* Ripple rings */}
      {!reduce &&
        [0, 1].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]"
            animate={{ scale: [1, 1.9], opacity: [0.45, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeOut',
              delay: i * 1.2,
            }}
          />
        ))}

      {/* Glowing button */}
      <motion.span
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white lg:h-14 lg:w-14"
        animate={
          reduce
            ? undefined
            : {
                boxShadow: [
                  '0 0 12px 2px rgba(37,211,102,.45)',
                  '0 0 28px 8px rgba(37,211,102,.75)',
                  '0 0 12px 2px rgba(37,211,102,.45)',
                ],
              }
        }
        style={
          reduce ? { boxShadow: '0 0 20px 4px rgba(37,211,102,.55)' } : undefined
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* WhatsApp logo */}
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6 lg:h-7 lg:w-7"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </motion.span>

      {/* Hover label (desktop only) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0d1220]/95 px-4 py-2 text-xs font-medium text-white opacity-0 shadow-xl shadow-black/40 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 lg:block"
      >
        Chat with us
      </span>
    </motion.a>
  )
}