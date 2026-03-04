/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "陳玥如",
  title: "您好，我是陳玥如",
  subTitle: emoji(
    "我是一位積極熱情的專業人士 🚀，具備多項跨領域專業能力，包含視覺設計 (Photoshop, Illustrator)、程式開發 (C#) 以及良好的外語溝通能力 (English)。期待能為貴公司貢獻所長！"
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/saadpasta",
  linkedin: "https://www.linkedin.com/in/saadpasta/",
  gmail: "saadpasta70@gmail.com",
  gitlab: "https://gitlab.com/saadpasta",
  facebook: "https://www.facebook.com/saad.pasta7",
  medium: "https://medium.com/@saadpasta",
  stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "專業技能",
  subTitle: "追求卓越，跨領域的專業能力",
  skills: [
    emoji("⚡ 視覺與平面設計能力 (Photoshop, Illustrator)"),
    emoji("⚡ 程式語言開發經驗 (C#)"),
    emoji("⚡ 國際化溝通能力 (English Proficiency)")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Adobe Photoshop",
      fontAwesomeClassname: "fas fa-image"
    },
    {
      skillName: "Adobe Illustrator",
      fontAwesomeClassname: "fas fa-pen-nib"
    },
    {
      skillName: "C#",
      fontAwesomeClassname: "fab fa-windows"
    },
    {
      skillName: "English",
      fontAwesomeClassname: "fas fa-language"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "您的畢業大學",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "XX學系 學士學位",
      duration: "201X年9月 - 201X年6月",
      desc: "在校期間參與各項專案，成績優異。",
      descBullets: [
        "修得軟體工程、作業系統等核心課程",
        "積極參與系學會與社團活動"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "前端與視覺設計 (Frontend/Design)", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "後端與程式邏輯 (Backend/Logic)",
      progressPercentage: "70%"
    },
    {
      Stack: "外語溝通 (Language)",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "專案設計師/工程師",
      company: "某某股份有限公司",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "2020年6月 – 至今",
      desc: "負責執行專案設計以及系統開發，並參與跨部門溝通與協作。",
      descBullets: [
        "運用 Photoshop 與 Illustrator 設計符合客戶需求的視覺素材",
        "使用 C# 協助開發內部管理系統"
      ]
    },
    {
      role: "前端開發實習生",
      company: "某科技新創",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "2019年5月 – 2020年5月",
      desc: "協助優化現有產品的使用者介面，並處理零星的 Bug。"
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "重要專案 (Big Projects)",
  subtitle: "過去參與或主導的具代表性專案",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "專案名稱 A",
      projectDesc: "這是一個結合視覺設計與系統開發的代表性專案。",
      footerLink: [
        {
          name: "造訪網站",
          url: "http://example.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "專案名稱 B",
      projectDesc: "負責其中的介面優化及 C# 後端功能串接。",
      footerLink: [
        {
          name: "檢視詳情",
          url: "http://example.com/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("成就與認證 🏆 "),
  subtitle:
    "我在專業領域上獲得的肯定、證書以及獎項",

  achievementsCards: [
    {
      title: "多益 (TOEIC) 金色證書",
      subtitle:
        "具備優秀的英語溝通與讀寫能力，能流暢地進行國際溝通與閱讀技術文件。",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "TOEIC Logo",
      footerLink: [
        {
          name: "查看證書",
          url: "#"
        }
      ]
    },
    {
      title: "C# 專業認證",
      subtitle:
        "取得 C# 相關開發能力認證，具備紮實的程式邏輯基礎。",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "C# Certification",
      footerLink: [
        {
          name: "查看詳情",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "文章與筆記 (Blogs)",
  subtitle:
    "我喜歡將學習到的技術與設計靈感記錄下來，並與大家分享。",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "#",
      title: "如何運用 Photoshop 提升網頁視覺效果",
      description:
        "探討網頁設計中視覺素材的重要性，以及如何快速產出高品質的圖像。"
    },
    {
      url: "#",
      title: "C# 開發心得與最佳實踐",
      description:
        "整理了在 C# 開發過程中的常見問題及程式碼重構建議。"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "講座與分享 (TALKS)",
  subtitle: emoji(
    "樂於分享知識，曾在不同的場合與大家交流 😅"
  ),

  talks: [
    {
      title: "使用者介面設計與實現",
      subtitle: "某技術年會 2023",
      slides_url: "#",
      event_url: "#"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "探討科技、設計與職場生活",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "履歷與作品集 (Resume)",
  subtitle: "歡迎下載我的完整履歷",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("聯絡我 ☎️"),
  subtitle:
    "對我的經歷有興趣嗎？歡迎來信或與我聯繫！",
  number: "+886-900-000-000",
  email_address: "example@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
