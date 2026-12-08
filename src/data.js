import profileImage from "@/assets/profile-image.jpg";
import pizzaProjectImage from "@/assets/pizza-project-image.png";
import chatbotProjectImage from "@/assets/chatbot-project-image.png";
import javascriptIcon from "@/assets/icons/icon-javascript.png";
import reactIcon from "@/assets/icons/icon-react.png";
import reduxIcon from "@/assets/icons/icon-redux.png";
import nodeIcon from "@/assets/icons/icon-node.png";
import vscodeIcon from "@/assets/icons/icon-vscode.png";
import figmaIcon from "@/assets/icons/icon-figma.png";

const contentData = {
  en: {
    header: {
      darkMode: "DARK MODE",
      lightMode: "LIGHT MODE",
      languageSwitch: {
        language: "TR",
        ariaLabel: "Switch language to Turkish",
      },
    },
    heroSection: {
      greeting: { p1: "Hello! 👋", p2: "Welcome to", p3: "My Personal Website" },
      intro:
        "I'm Tarik. I'm a full-stack developer. I can craft solid and scalable frontend products. <br/> Let's meet!",
      profileImage: profileImage,
      socials: [
        {
          alt_text: "linkedin",
          path: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
          link: "https://www.linkedin.com/in/tarikbagcioglu",
        },
        {
          alt_text: "github",
          path: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",
          link: "https://github.com/tarikbagcioglu",
        },
      ],
      ctaHTML: {
        p1: "Currently <strong>Freelancing</strong> for <strong>UX, UI, & Web Design</strong> Project.",
        p2: 'Invite me to join your team → <a href="mailto:tarikbagcioglu@gmail.com">tarikbagcioglu[at]gmail.com</a>',
      },
    },
    skillsSection: {
      title: "Tools I Love Working With",
      skills: [
        { name: "JavaScript", icon: javascriptIcon },
        { name: "React", icon: reactIcon },
        { name: "Redux", icon: reduxIcon },
        { name: "Node", icon: nodeIcon },
        { name: "VS Code", icon: vscodeIcon },
        { name: "Figma", icon: figmaIcon },
      ],
    },
    profileSection: {
      title: "Profile",
      basicInfo: {
        title: "Basic Information",
        items: [
          { label: "Date of Birth:", value: "15.03.2000" },
          { label: "City of Residence:", value: "Frankfurt am Main" },
          {
            label: "Education:",
            value: "Ibn Haldun University, Media and Communication, B.A., 2024",
          },
          {
            label: "",
            value: "Ibn Haldun University, Psychology, B.A., 2025",
          },
          { label: "Preferred Role:", value: "Frontend, UI&UX Design" },
        ],
      },
      aboutMe: {
        title: "About me",
        paragraphs: [
          "I'm a frontend developer and UI/UX designer. I work with React, Redux, Tailwind and Figma. Design systems and better user interaction are my focus.",
          "I started coding with Delphi as a kid and came back after a long break. At Bilişim Vadisi, I coordinated design and software teams. I'm now learning TypeScript and Next.js. I'm looking for a frontend role. My long-term goal is DevOps.",
        ],
      },
    },
    projectsSection: {
      title: "Projects",
      cardColors: [
        "#DDEEFE",
        "#D9F6F1",
        "#E8E3FC",
        "#FDF5D6",
        "#E3F5DA",
        "#D8F1F8",
      ],
      viewOnGithub: "View on Github",
      goToApp: "Go to app →",
      projects: [
        {
          title: "Pizza Order App",
          description:
            "A pizza ordering app where users build their order through a form and submit it in a few steps. Form handling and validation are done with React Hook Form, pages are connected with React Router, and orders are sent to an API with Axios. The main user flow is covered by Cypress end-to-end tests.",
          tags: [
            "React",
            "React-Hook-Form",
            "React-Router",
            "Axios",
            "Cypress.io",
          ],
          image: pizzaProjectImage,
          githubLink:
            "https://github.com/bagcioglu-tarik/fsweb-s8-challenge-pizza",
          appLink: "https://pizzaorderwebsite.vercel.app",
        },
        {
          title: "AI Chatbot",
          description:
            "A chat interface powered by the Gemini API, where users can talk to an AI assistant. Requests are made with Axios and managed with TanStack Query, which handles loading and error states. The interface is built with Tailwind and Shadcn components.",
          tags: [
            "React",
            "Axios",
            "TanStack Query",
            "Gemini API",
            "Tailwind",
            "Shadcn",
          ],
          image: chatbotProjectImage,
          githubLink: "https://github.com",
          appLink: "https://example.com",
        },
      ],
    },
    footerSection: {
      title: "Let's work together <br/> on your next product.",
      links: [
        { text: "Github", url: "https://github.com/bagcioglu-tarik" },
        { text: "Personal Blog", url: "#" },
        { text: "Linkedin", url: "https://www.linkedin.com" },
        { text: "Email", url: "mailto:tarikbagcioglu@gmail.com" },
      ],
      linkColors: ["#1769FF", "#000", "#0077B5", "#AF0C48"],
    },
  },
  tr: {
    header: {
      darkMode: "KARANLIK MOD",
      lightMode: "AYDINLIK MOD",
      languageSwitch: {
        language: "EN",
        ariaLabel: "İngilizceye geçmek için tıklayın",
      },
    },
    heroSection: {
      greeting: {
        p1: "Merhaba! 👋",
        p2: "Kişisel Web Siteme",
        p3: "Hoş Geldiniz",
      },
      intro:
        "Ben Tarik. Full-stack geliştiriciyim. Sağlam ve ölçeklenebilir frontend ürünleri geliştirebilirim. <br/> Hadi tanışalım!",
      profileImage: profileImage,
      socials: [
        {
          alt_text: "linkedin",
          path: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
          link: "https://www.linkedin.com/in/tarikbagcioglu",
        },
        {
          alt_text: "github",
          path: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",
          link: "https://github.com/tarikbagcioglu",
        },
      ],
      ctaHTML: {
        p1: "Şu anda <strong>UX, UI ve Web Tasarım</strong> projelerinde <strong>freelance</strong> olarak çalışıyorum.",
        p2: 'Beni ekibinize davet edin → <a href="mailto:tarikbagcioglu@gmail.com">tarikbagcioglu[at]gmail.com</a>',
      },
    },
    skillsSection: {
      title: "Severek Kullandığım Araçlar",
      skills: [
        { name: "JavaScript", icon: javascriptIcon },
        { name: "React", icon: reactIcon },
        { name: "Redux", icon: reduxIcon },
        { name: "Node", icon: nodeIcon },
        { name: "VS Code", icon: vscodeIcon },
        { name: "Figma", icon: figmaIcon },
      ],
    },
    profileSection: {
      title: "Profilim",
      basicInfo: {
        title: "Bilgilerim",
        items: [
          { label: "Doğum Tarihi:", value: "15.03.2000" },
          { label: "İkamet Şehri:", value: "Frankfurt am Main" },
          {
            label: "Eğitim Durumu:",
            value: "İbn Haldun Üniversitesi, Medya ve İletişim, Lisans, 2024",
          },
          {
            label: "",
            value: "İbn Haldun Üniversitesi, Psikoloji, Lisans, 2025",
          },
          { label: "Tercih Ettiği Rol:", value: "Frontend, UI" },
        ],
      },
      aboutMe: {
        title: "Hakkımda",
        paragraphs: [
          "Frontend geliştirici ve UI/UX tasarımcısıyım. React, Redux, Tailwind ve Figma ile çalışıyorum. Odağım design system'ler ve daha iyi kullanıcı etkileşimi.",
          "Çocukken Delphi ile kod yazmaya başladım, uzun bir aradan sonra geri döndüm. Bilişim Vadisi'nde tasarım ve yazılım ekiplerini koordine ettim. Şu anda TypeScript ve Next.js öğreniyorum. Frontend pozisyonu arıyorum. Uzun vadeli hedefim DevOps.",
        ],
      },
    },
    projectsSection: {
      title: "Projeler",
      cardColors: [
        "#DDEEFE",
        "#D9F6F1",
        "#E8E3FC",
        "#FDF5D6",
        "#E3F5DA",
        "#D8F1F8",
      ],
      viewOnGithub: "Github'da Gör",
      goToApp: "Uygulamaya Git →",
      projects: [
        {
          title: "Pizza Sipariş Uygulaması",
          description:
            "Kullanıcıların bir form üzerinden siparişlerini oluşturup birkaç adımda gönderebildiği bir pizza sipariş uygulaması. Form yönetimi ve doğrulama React Hook Form ile, sayfa geçişleri React Router ile yapılıyor; siparişler Axios ile bir API'ye gönderiliyor. Ana kullanıcı akışı Cypress ile uçtan uca testlerle kapsanıyor.",
          tags: [
            "React",
            "React-Hook-Form",
            "React-Router",
            "Axios",
            "Cypress.io",
          ],
          image: pizzaProjectImage,
          githubLink:
            "https://github.com/bagcioglu-tarik/fsweb-s8-challenge-pizza",
          appLink: "https://pizzaorderwebsite.vercel.app",
        },
        {
          title: "AI Sohbet Botu",
          description:
            "Kullanıcıların bir yapay zekâ asistanıyla konuşabildiği, Gemini API tabanlı bir sohbet arayüzü. İstekler Axios ile atılıyor ve TanStack Query ile yönetiliyor; yükleme ve hata durumlarını da bu kütüphane takip ediyor. Arayüz Tailwind ve Shadcn bileşenleriyle oluşturuldu.",
          tags: [
            "React",
            "Axios",
            "TanStack Query",
            "Gemini API",
            "Tailwind",
            "Shadcn",
          ],
          image: chatbotProjectImage,
          githubLink: "https://github.com",
          appLink: "https://example.com",
        },
      ],
    },
    footerSection: {
      title: "Bir sonraki ürününüzde <br/> birlikte çalışalım.",
      links: [
        { text: "Github", url: "https://github.com/bagcioglu-tarik" },
        { text: "Kişisel Blog", url: "#" },
        { text: "Linkedin", url: "https://www.linkedin.com" },
        { text: "E-posta", url: "mailto:tarikbagcioglu@gmail.com" },
      ],
      linkColors: ["#1769FF", "#000", "#0077B5", "#AF0C48"],
    },
  },
};

export default contentData;
