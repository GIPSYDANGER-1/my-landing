export const siteContent = {
  brand: 'One TCG',
  theme: {
    lightLabel: '라이트 모드',
    darkLabel: '다크 모드',
  },
  nav: [
    { label: '문제', href: '#pain' },
    { label: '이용 방법', href: '#steps' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '핵심 기능', href: '#features' },
  ],
  hero: {
    kicker: 'ONE TCG PRE-OPEN',
    title: '카드 한 장의 등급부터 자산 현황까지',
    description:
      '촬영 한 번으로 예상 등급과 원화 시세를 확인하고, 카드는 디지털 바인더에 정리해 보세요.',
    cta: '대기자 등록하기',
  },
  pain: {
    kicker: 'FOR COLLECTORS',
    title: '카드가 많아질수록, 확인할 것도 많아집니다',
    description:
      '그레이딩 전 등급을 가늠하기 어렵고, 국내 시세를 알아보거나 흩어진 카드의 보유 현황을 확인하는 일도 번거롭습니다.',
    items: [
      {
        number: '01',
        title: '맡기기 전엔 알기 어려운 등급',
        text: '예상 등급을 모른 채 그레이딩 비용과 시간을 들이기 망설여집니다.',
      },
      {
        number: '02',
        title: '국내에서의 시세 파악',
        text: '해외 시세만으로는 국내에서의 거래 가격을 가늠하기 어렵습니다.',
      },
      {
        number: '03',
        title: '바인더와 박스에 흩어진 카드',
        text: '보유 현황을 확인하려면 카드를 하나씩 꺼내 봐야 합니다.',
      },
    ],
  },
  steps: {
    kicker: 'HOW IT WORKS',
    title: '촬영부터 컬렉션 정리까지',
    description:
      '카드를 등록하고, 컬렉션 관리에 필요한 정보를 한곳에서 확인해 보세요.',
    items: [
      {
        number: '01',
        title: '카드 촬영',
        text: '카드 앞면과 뒷면을 촬영합니다.',
      },
      {
        number: '02',
        title: '정보 확인',
        text: '카드 인식 결과와 예상 등급, 국내외 시세를 확인합니다.',
      },
      {
        number: '03',
        title: '바인더에 정리',
        text: '카드를 디지털 바인더에 등록하고 보유 정보를 관리합니다.',
      },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: '자주 묻는 질문',
    items: [
      {
        question: 'One TCG는 어떤 카드를 지원하나요?',
        answer: '한국판, 영어판, 일본판 카드의 인식을 지원할 예정입니다.',
      },
      {
        question: '예상 등급은 실제 등급과 동일한가요?',
        answer: '예상 등급은 공개된 판정 기준을 참고한 정보이며 실제 그레이딩 결과를 보장하지 않습니다.',
      },
      {
        question: '시세 정보는 어떤 기준으로 제공되나요?',
        answer: '국내외 거래가와 시장 데이터를 원화로 확인할 수 있으며, 참고용 정보로 제공됩니다.',
      },
    ],
  },
  features: {
    kicker: 'CORE FEATURES',
    title: '한국판과 해외판 컬렉션을 한곳에서',
    description:
      '카드 정보부터 시세와 보유 현황까지, 컬렉션 관리에 필요한 기능을 담았습니다.',
    items: [
      {
        icon: 'scan',
        title: '카드 인식과 예상 등급',
        text: '한국판·영어판·일본판 카드를 인식하고, 공개된 판정 기준을 바탕으로 예상 등급을 제공합니다.',
      },
      {
        icon: 'chart',
        title: '국내외 시세와 그레이딩 비용',
        text: '해외 거래가와 국내 중고 거래가를 원화로 확인하고, 해외 발송비와 수수료를 살펴볼 수 있습니다.',
      },
      {
        icon: 'binder',
        title: '디지털 바인더',
        text: '보유 수량과 보관 위치, 컬렉션의 총 자산 가치를 관리할 수 있습니다.',
      },
    ],
    disclaimer:
      '예상 등급과 시세는 참고 정보이며, 실제 그레이딩 결과나 거래 가격을 보장하지 않습니다.',
  },
  waitlist: {
    kicker: 'COMING SOON',
    title: 'One TCG의 출시 소식을 가장 먼저 받아보세요',
    description: '이메일을 남기고 오픈 알림을 신청하세요.',
    placeholder: '이메일 주소',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다.',
    countTemplate: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: '© 2026 One TCG. All rights reserved.',
}
