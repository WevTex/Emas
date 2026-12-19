import { useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { useSiteData } from '../context/SiteDataContext';
import { trackConversion } from '../utils/contactLinks';

const starterPromptsFr = [
  'Quel est le tarif indicatif pour un grand ménage à Casablanca ?',
  'Proposez-vous un contrat d’entretien pour bureaux ?',
  'Comment demander un devis fin de chantier rapidement ?'
];

const starterPromptsAr = [
  'ما هو السعر الاسترشادي للتنظيف العميق بالدار البيضاء؟',
  'هل توفرون عقود تنظيف دورية للشركات والمكاتب؟',
  'كيف أطلب عرض سعر سريع للتنظيف بعد الأشغال؟'
];

function ChatAssistant({ language = 'fr' }) {
  const { content, apiBaseUrl } = useSiteData();
  const arabic = language === 'ar';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: arabic
        ? 'مرحباً بكم في إيماس للتنظيف. يمكنني مساعدتكم بخصوص الأسعار التقديرية (ابتداءً من 150 درهم) والمواعيد المتاحة بالدار البيضاء.'
        : 'Bonjour. Je suis l’assistant EMAS Nettoyage. Je peux vous orienter sur nos tarifs indicatifs (à partir de 150 DH), créneaux à Casablanca et devis gratuits.'
    }
  ]);
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const listRef = useRef(null);

  const phone = content?.phone || '+212 725 57 25 50';
  const phoneDigits = phone.replace(/[^\d+]/g, '');
  const whatsappDigits = phone.replace(/\D/g, '');
  const endpoint = useMemo(() => `${apiBaseUrl}/api/assistant/chat`, [apiBaseUrl]);
  const starterPrompts = arabic ? starterPromptsAr : starterPromptsFr;

  const pushMessage = (role, contentText) => {
    setMessages((prev) => [...prev, { role, content: contentText }]);
    setTimeout(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    }, 10);
  };

  const sendMessage = async (value) => {
    const nextText = String(value || text).trim();
    if (!nextText || isSending) return;

    setErrorMessage('');
    setText('');
    setIsSending(true);
    pushMessage('user', nextText);

    try {
      const historyForApi = [...messages, { role: 'user', content: nextText }]
        .filter((item) => item.role === 'user' || item.role === 'assistant')
        .slice(-8);

      const response = await axios.post(endpoint, { messages: historyForApi });
      const reply = String(response.data?.reply || '').trim();
      if (!reply) {
        throw new Error('Empty assistant response');
      }
      pushMessage('assistant', reply);
    } catch {
      setErrorMessage(
        arabic
          ? 'الدردشة غير متاحة مؤقتاً. يرجى الاتصال بنا مباشرة.'
          : 'Le chat est temporairement indisponible. Merci de nous appeler directement.'
      );
      pushMessage(
        'assistant',
        arabic
          ? `الدردشة غير متاحة حالياً. يمكنكم الاتصال بنا على ${phone}.`
          : `Le chat est temporairement indisponible. Vous pouvez nous appeler au ${phone}.`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="chat-assistant" lang={arabic ? 'ar-MA' : 'fr'} dir={arabic ? 'rtl' : 'ltr'}>
      {isOpen && (
        <section className="chat-panel" aria-label={arabic ? 'مساعد إيماس للتنظيف' : 'EMAS AI assistant'}>
          <header className="chat-header">
            <div>
              <strong>{arabic ? 'مساعد إيماس للتنظيف' : 'EMAS Assistant'}</strong>
              <p>{arabic ? 'عروض الأسعار، الأسعار الاسترشادية والمواعيد.' : 'Devis nettoyage, tarifs indicatifs et créneaux.'}</p>
            </div>
            <button type="button" className="chat-close" onClick={() => setIsOpen(false)} aria-label={arabic ? 'إغلاق الدردشة' : 'Close chat'}>
              <i className="bi bi-x-lg" />
            </button>
          </header>

          <div className="chat-starters">
            {starterPrompts.map((prompt) => (
              <button key={prompt} type="button" onClick={() => sendMessage(prompt)} disabled={isSending}>
                {prompt}
              </button>
            ))}
          </div>

          <div className="chat-messages" ref={listRef}>
            {messages.map((item, index) => (
              <article key={`${item.role}-${index}`} className={`chat-bubble ${item.role === 'user' ? 'chat-user' : 'chat-bot'}`}>
                {item.content}
              </article>
            ))}
          </div>

          {errorMessage && <p className="chat-error">{errorMessage}</p>}

          <form
            className="chat-input-row"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={arabic ? 'اكتب رسالتك هنا...' : 'Ecrivez votre message...'}
              maxLength={500}
              disabled={isSending}
            />
            <button type="submit" disabled={isSending || !text.trim()}>
              {isSending ? '...' : (arabic ? 'إرسال' : 'Send')}
            </button>
          </form>

          <div className="chat-quick-contact">
            <a href={`tel:${phoneDigits}`} onClick={() => trackConversion('call_chat')}><i className="bi bi-telephone-fill" /> <bdi dir="ltr">{phone}</bdi></a>
            <a href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer" onClick={() => trackConversion('whatsapp_chat')}><i className="bi bi-whatsapp" /> {arabic ? 'واتساب' : 'WhatsApp'}</a>
          </div>
        </section>
      )}

      <button type="button" className="chat-launcher" onClick={() => setIsOpen((prev) => !prev)} aria-label={arabic ? 'فتح المساعد الذكي' : 'Open assistant'}>
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} />
      </button>
    </div>
  );
}

export default ChatAssistant;
