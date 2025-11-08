import i18n from 'meteor/lu-intl/settings'
import { useUser } from 'meteor/react-meteor-accounts'
import { useTracker } from 'meteor/react-meteor-data'
import React, { type FC, type ReactNode, useEffect, useState } from 'react'
import { IntlProvider, type MessageFormatElement } from 'react-intl'
import { ReactiveDict } from 'meteor/reactive-dict'

// LocalState
export const LocalState = new ReactiveDict<{
  LOCALE: string
  LANG_MSG: {
    locales: string[]
    [key: string]: string
  }
}>()

// TODO merge with `determineLanguage` from core/helpers.ts
function determineLocaleFromBrowser(): string {
  const browserLocale =
    navigator?.languages?.[0] ||
    navigator.language ||
    navigator.browserLanguage ||
    navigator.userLanguage ||
    'en'
  // check that we support that locale
  for (const lc of i18n.allSupportedLocales()) {
    if (lc === browserLocale) {
      if (browserLocale === 'pt-PT') return 'pt-PT'
      return browserLocale.split('-')[0]
    }
  }
  return browserLocale
}

export const LangContainer: FC<{ children: ReactNode }> = ({ children }) => {
  const user = useUser()
  const initialUrlLang =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('lang')
      : null
  const [locale, setLocale] = useState(
    user?.profile?.language ||
      initialUrlLang ||
      LocalState.get('LOCALE') ||
      determineLocaleFromBrowser(),
  )
  const [messages, setMessages] = useState<
    Record<string, string> | Record<string, MessageFormatElement[]>
  >()
  const [loading, setLoading] = useState(false)

  function getMessages(locale: string, messageLocales?: string[]) {
    setLoading(true)
    if (messageLocales?.includes(locale)) {
      return
    }

    switch (locale) {
      case 'cs':
      case 'cs-CZ':
        import('meteor/lu-intl/cs-CZ').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'sk':
      case 'sk-SK':
        import('meteor/lu-intl/sk-SK').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'es':
      case 'es-ES':
      case 'es-AR':
      case 'es-CL':
      case 'es-CO':
      case 'es-MX':
      case 'es-PE':
      case 'es-UY':
      case 'es-VE':
      case 'es-EC':
      case 'es-GT':
      case 'es-CR':
      case 'es-PA':
      case 'es-DO':
      case 'es-PY':
      case 'es-BO':
      case 'es-SV':
      case 'es-HN':
      case 'es-NI':
      case 'es-PR':
      case 'es-419':
        import('meteor/lu-intl/es-ES').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'de':
      case 'de-DE':
      case 'de-AT':
      case 'de-CH':
      case 'de-LU':
      case 'de-LI':
        import('meteor/lu-intl/de-DE').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'ja':
      case 'ja-JP':
        import('meteor/lu-intl/ja-JP').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'pl':
      case 'pl-PL':
        import('meteor/lu-intl/pl-PL').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'fr':
      case 'fr-FR':
      case 'fr-CA':
      case 'fr-BE':
      case 'fr-CH':
      case 'fr-LU':
      case 'fr-MA':
      case 'fr-SN':
        import('meteor/lu-intl/fr-FR').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'pt':
      case 'pt-PT':
      case 'pt-AO':
      case 'pt-MZ':
      case 'pt-GW':
      case 'pt-CV':
      case 'pt-ST':
      case 'pt-TL':
        import('meteor/lu-intl/pt-PT').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      // Brazilian Portuguese is separate and currently not available; fall back to English
      case 'pt-BR':
        import('meteor/lu-intl/en').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'ru':
      case 'ru-RU':
      case 'ru-UA':
      case 'ru-KZ':
      case 'ru-BY':
        import('meteor/lu-intl/ru-RU').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'id':
      case 'id-ID':
        import('meteor/lu-intl/id-ID').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'uk':
      case 'uk-UA':
        import('meteor/lu-intl/uk-UA').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'nl':
      case 'nl-NL':
      case 'nl-BE':
        import('meteor/lu-intl/nl-NL').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'it':
      case 'it-IT':
      case 'it-CH':
        import('meteor/lu-intl/it-IT').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'fi':
      case 'fi-FI':
        import('meteor/lu-intl/fi-FI').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'et':
      case 'et-EE':
        import('meteor/lu-intl/et-EE').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'hu':
      case 'hu-HU':
        import('meteor/lu-intl/hu-HU').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'no':
      case 'no-NO':
      case 'nb':
      case 'nb-NO':
      case 'nn':
      case 'nn-NO':
        import('meteor/lu-intl/no-NO').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'sv':
      case 'sv-SE':
      case 'sv-FI':
        import('meteor/lu-intl/sv-SE').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'eo':
      case 'eo-UY':
        import('meteor/lu-intl/eo-UY').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'vi':
      case 'vi-VN':
        import('meteor/lu-intl/vi-VN').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'ko':
      case 'ko-KR':
      case 'ko-KP':
        import('meteor/lu-intl/ko-KR').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      case 'zh':
      case 'zh-TW':
      case 'zh-HK':
      case 'zh-MO':
      case 'zh-CN':
      case 'zh-SG':
        import('meteor/lu-intl/zh-TW').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
      // case 'en':
      default:
        import('meteor/lu-intl/en').then((msg) => {
          setMessages(msg.default)
          setLoading(false)
        })
        break
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (!messages && !loading) {
      getMessages(locale)
    }
  }, [locale])

  // When user logs-in, change the language
  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    const language = user?.profile?.language
    if (user && language !== locale && !loading) {
      setLocale(language)
      getMessages(language, messages?.locales)
    }
  }, [user?._id])

  // Change the language when the locale changes
  useTracker(() => {
    const newLocale = LocalState.get('LOCALE')
    if (newLocale && locale !== newLocale && !loading) {
      setLocale(newLocale)
      getMessages(newLocale, messages?.locales)
    }
    // Keep <html lang> in sync (runs on reactive LocalState changes)
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', newLocale || locale || 'en')
    }
  }, [LocalState.get('LOCALE')])

  if (!messages) {
    return <>Loading...</>
  }

  return (
    <IntlProvider
      defaultLocale="en"
      formats={i18n.intlCurrencyFormats}
      key={locale}
      locale={locale}
      messages={messages}
    >
      {children}
    </IntlProvider>
  )
}
