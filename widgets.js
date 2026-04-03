// Dark Mode + Language Switcher (EN/GE) for Clipzy

const translations = {
  // Nav
  "About": "ჩვენ შესახებ",
  "Work": "ნამუშევრები",
  "Service": "სერვისი",
  "Pricing": "ფასები",
  "Book A Free Meeting": "დაჯავშნე უფასო შეხვედრა",

  // Hero
  "Agency that makes your videos & reels viral": "სააგენტო, რომელიც თქვენს ვიდეოებს და რილსებს ვირუსულს გახდის",
  "Agency that makes your": "სააგენტო, რომელიც თქვენს",
  "videos & reels": "ვიდეოებს და რილსებს",
  "viral": "ვირუსულს გახდის",
  "Short-form video editing for influencers, creators, and brands": "მოკლეფორმატიანი ვიდეოს რედაქტირება ინფლუენსერებისთვის, კრეატორებისთვის და ბრენდებისთვის",
  "View Our Works": "ნახე ჩვენი ნამუშევრები",
  "Trusted by": "ენდობა",
  "founders & business owners": "დამფუძნებელი და ბიზნეს მფლობელი",

  // 3-step process
  "How It Works": "როგორ მუშაობს",
  "Simple 3-Step Process": "მარტივი 3-საფეხურიანი პროცესი",
  "Submit Your Footage": "ატვირთე შენი ფუტაჟი",
  "Upload your raw footage from DSLR or iPhone": "ატვირთე ნედლი ფუტაჟი DSLR-დან ან iPhone-დან",
  "We Edit Instantly": "ჩვენ მყისიერად ვარედაქტირებთ",
  "Our team edits your videos with trending hooks": "ჩვენი გუნდი ვიდეოებს ტრენდული ჰუქებით ამონტაჟებს",
  "Upload & Go Viral": "ატვირთე და გახდი ვირუსული",
  "Upload the finished video and watch the results": "ატვირთე მზა ვიდეო და უყურე შედეგებს",

  // Stats
  "Total Views for Clients": "კლიენტების საერთო ნახვები",
  "Videos Edited": "რედაქტირებული ვიდეოები",
  "Revenue Generated": "გენერირებული შემოსავალი",
  "Countries Served": "მომსახურების ქვეყნები",

  // Services
  "Our Services": "ჩვენი სერვისები",
  "YouTube Shorts": "YouTube Shorts",
  "Instagram Reels": "Instagram Reels",
  "TikTok Videos": "TikTok ვიდეოები",
  "Video Editing": "ვიდეო რედაქტირება",
  "Motion Graphics": "მოშენ გრაფიკა",
  "Brand Strategy": "ბრენდ სტრატეგია",

  // Benefits
  "Why Clipzy": "რატომ Clipzy",
  "Save 70-80% on video editing costs": "დაზოგე 70-80% ვიდეო რედაქტირების ხარჯებზე",
  "Save 70-80% on salaries vs in-house editors": "დაზოგე 70-80% ხელფასებზე შტატიან რედაქტორებთან შედარებით",
  "Hire within days, not weeks": "დაიქირავე დღეებში, არა კვირებში",
  "Expertly trained on trending formats": "ექსპერტულად მომზადებული ტრენდულ ფორმატებში",
  "2-week average placement timeline": "2-კვირიანი საშუალო განთავსების ვადა",
  "Get Started": "დაწყება",

  // Testimonials
  "Testimonials": "მიმოხილვები",
  "Creators love us": "კრეატორები გვიყვარს",

  // Pricing
  "Simple pricing": "მარტივი ფასები",
  "Monthly": "თვიური",
  "Yearly": "წლიური",
  "Popular": "პოპულარული",
  "Clipstart": "Clipstart",
  "ReelFlow": "ReelFlow",
  "ViralBoost": "ViralBoost",
  "For creators getting started": "დამწყები კრეატორებისთვის",
  "For serious creators": "სერიოზული კრეატორებისთვის",
  "For brands & agencies": "ბრენდებისა და სააგენტოებისთვის",
  "Custom": "ინდივიდუალური",
  "Contact Us": "დაგვიკავშირდით",

  // FAQ
  "Frequently Asked Questions": "ხშირად დასმული კითხვები",
  "What kind of footage do you need?": "რა ტიპის ფუტაჟი გჭირდებათ?",
  "How fast is the turnaround?": "რამდენად სწრაფია შესრულება?",
  "Can I get revisions?": "შესაძლებელია რევიზიები?",
  "Do you handle posting too?": "თქვენ პოსტინგსაც აკეთებთ?",
  "Can I cancel anytime?": "შემიძლია ნებისმიერ დროს გაუქმება?",

  // CTA
  "Ready to go viral?": "მზად ხარ ვირუსული გახდე?",
  "Book a free meeting": "დაჯავშნე უფასო შეხვედრა",

  // Footer
  "Pages": "გვერდები",
  "Legal": "იურიდიული",
  "About Us": "ჩვენ შესახებ",
  "Works": "ნამუშევრები",
  "Services": "სერვისები",
  "Terms & Conditions": "წესები და პირობები",
  "Privacy Policy": "კონფიდენციალურობა",
  "Blogs": "ბლოგები",
  "Contact": "კონტაქტი",
};

let currentLang = 'EN';
const originalTexts = new Map();

function translatePage(lang) {
  if (lang === currentLang) return;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    { acceptNode: n => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }
  );

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const text = node.textContent.trim();
    if (!text) return;

    if (lang === 'GE') {
      if (!originalTexts.has(node)) originalTexts.set(node, node.textContent);
      if (translations[text]) {
        node.textContent = node.textContent.replace(text, translations[text]);
        return;
      }
      for (const [en, ge] of Object.entries(translations)) {
        if (node.textContent.includes(en)) {
          node.textContent = node.textContent.replace(en, ge);
        }
      }
    } else {
      if (originalTexts.has(node)) {
        node.textContent = originalTexts.get(node);
      }
    }
  });

  currentLang = lang;
}

function switchLang(lang) {
  translatePage(lang);
  document.getElementById('current-lang').textContent = lang;
  document.getElementById('lang-menu').classList.remove('show');
  document.querySelectorAll('.lang-option').forEach(el => {
    el.classList.toggle('active', el.textContent.includes(lang === 'EN' ? 'English' : 'ქართული'));
  });
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const btn = document.getElementById('theme-toggle');
  const isLight = document.body.classList.contains('light-mode');
  btn.querySelector('.theme-icon').textContent = isLight ? '☀️' : '🌙';
  btn.querySelector('.theme-text').textContent = isLight ? 'Light' : 'Dark';
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('.lang-dropdown')) {
    document.getElementById('lang-menu')?.classList.remove('show');
  }
});
