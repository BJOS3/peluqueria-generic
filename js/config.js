/**
 * Archivo de configuración autoadministrable — Peluquería Tu Estilo
 * Modifica precios, duraciones, servicios, portafolio o preguntas frecuentes
 * directamente aquí sin tocar la lógica de la aplicación en js/app.js.
 */
const SALON_CONFIG = {
  whatsappNumber: '56937378441',
  coordinates: [-33.6855, -71.2146],
  categories: [
    { id: 'alisados', label: 'Alisados' },
    { id: 'corte', label: 'Corte' },
    { id: 'colorimetria', label: 'Colorimetría' },
    { id: 'tratamientos', label: 'Tratamientos' },
    { id: 'peinados', label: 'Peinados y Maquillaje' }
  ],
  services: [
    {
      id: 'alisado-fotonico',
      category: 'alisados',
      name: 'Alisado Fotónico',
      description: 'Alisado con activación lumínica que sella la cutícula, elimina el frizz y deja el cabello suave y brillante.',
      duration: '2 hrs 30 min',
      price: 'Desde $45.000 (ref.)'
    },
    {
      id: 'alisado-fotonico-premium',
      category: 'alisados',
      name: 'Alisado Fotónico Premium',
      description: 'Fórmula de nutrición intensiva para lograr brillo espejo, sedosidad prolongada y control total del volumen.',
      duration: '3 hrs',
      price: 'Desde $55.000 (ref.)'
    },
    {
      id: 'corte-dama',
      category: 'corte',
      name: 'Corte de Cabello Dama',
      description: 'Diagnóstico según forma del rostro, corte en capas o recto, lavado y secado de terminación.',
      duration: '45 min',
      price: '$12.000 (ref.)'
    },
    {
      id: 'corte-varon-nino',
      category: 'corte',
      name: 'Corte Caballero o Infantil',
      description: 'Corte clásico o moderno con tijera y máquina, perfilado limpio y peinado final.',
      duration: '35 min',
      price: '$10.000 (ref.)'
    },
    {
      id: 'balayage-color',
      category: 'colorimetria',
      name: 'Balayage / Iluminación',
      description: 'Técnica de aclarado gradual con matización personalizada e hidratación protectora.',
      duration: '3 hrs 30 min',
      price: 'Desde $65.000 (ref.)'
    },
    {
      id: 'tinte-raiz',
      category: 'colorimetria',
      name: 'Coloración Raíz o Completa',
      description: 'Cobertura de canas o renovación de tono uniforme con productos profesionales.',
      duration: '1 hr 45 min',
      price: 'Desde $32.000 (ref.)'
    },
    {
      id: 'hidratacion-capilar',
      category: 'tratamientos',
      name: 'Masaje Capilar e Hidratación Profunda',
      description: 'Recuperación de hebra seca o procesada con sellado térmico y nutrición intensiva.',
      duration: '50 min',
      price: '$20.000 (ref.)'
    },
    {
      id: 'extensiones',
      category: 'tratamientos',
      name: 'Evaluación y Postura de Extensiones',
      description: 'Asesoría de tono, largo y técnica adecuada para sumar volumen o extensión natural.',
      duration: '1 hr 30 min',
      price: 'Según evaluación'
    },
    {
      id: 'peinado-eventos',
      category: 'peinados',
      name: 'Peinado para Eventos y Novias',
      description: 'Recogidos, ondas al agua o semirecogidos con fijación de larga duración.',
      duration: '1 hr 15 min',
      price: 'Desde $28.000 (ref.)'
    },
    {
      id: 'maquillaje-social',
      category: 'peinados',
      name: 'Maquillaje Profesional Social',
      description: 'Preparación de piel y maquillaje de larga duración adaptado a luz de día o noche.',
      duration: '1 hr',
      price: 'Desde $30.000 (ref.)'
    }
  ],
  portfolio: [
    {
      id: 'p1',
      category: 'alisados',
      serviceId: 'alisado-fotonico-premium',
      title: 'Alisado Fotónico Premium — Brillo Espejo',
      desc: 'Resultado liso natural, cutícula sellada y reducción de frizz desde la primera aplicación.',
      img: 'assets/alisado-despues.webp'
    },
    {
      id: 'p2',
      category: 'cortes',
      serviceId: 'corte-dama',
      title: 'Corte en Capas con Movimiento Natural',
      desc: 'Descarga de peso en puntas y ondas suaves para dar volumen y fluidez.',
      img: 'assets/corte-capas.webp'
    },
    {
      id: 'p3',
      category: 'color',
      serviceId: 'balayage-color',
      title: 'Iluminación Caramelo + Hidratación',
      desc: 'Reflejos cálidos integrados con tratamiento reparador para mantener la hebra sana.',
      img: 'assets/color-hidratacion.webp'
    }
  ],
  faqs: [
    {
      q: '¿Qué medios de pago aceptan en el salón?',
      a: 'Aceptamos tarjetas de débito, pagos móviles sin contacto (NFC) y efectivo.'
    },
    {
      q: '¿Atienden los fines de semana?',
      a: 'Sí, atendemos de lunes a domingo de 09:00 a 19:00 horas en Florencio Astudillo 728, Melipilla.'
    },
    {
      q: '¿Necesito hacer prueba de mechón antes de un alisado o color?',
      a: 'Si tu cabello tiene decoloraciones recientes, tinturas oscuras o procesos químicos previos, realizamos un diagnóstico y prueba de mechón para cuidar la salud de tu hebra.'
    },
    {
      q: '¿Cuánto dura el Alisado Fotónico?',
      a: 'Dependiendo del tipo de cabello y los cuidados posteriores con shampoo sin sal/sulfatos, el efecto suele mantenerse entre 3 y 5 meses.'
    }
  ],
  timeSlots: ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30']
};
