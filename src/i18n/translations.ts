export type Language = 'am' | 'en';

export const translations = {
  am: {
    nav: {
      home: "መነሻ",
      offices: "ቢሮዎች",
      mayor: "ከንቲባ ቢሮ",
      finance: "የገንዘብ ቢሮ",
      land: "የመሬት አስተዳደር",
      trade: "የንግድ ፈቃድ",
      health: "የጤና ክፍል",
      contact: "አድራሻ"
    },
    hero: {
      title: "እንኳን ወደ ቦዲቲ ከተማ አስተዳደር በደህና መጡ",
      subtitle: "ለከተማችን ነዋሪዎች ቀልጣፋ እና ግልጽ አገልግሎት ለመስጠት እንሰራለን።",
      explore: "አገልግሎቶችን ይመልከቱ"
    },
    offices: {
      mayor: {
        name: "ከንቲባ ቢሮ",
        desc: "የከንቲባው ቢሮ የከተማዋን ዋና ስራ አስፈፃሚ ተግባራት የሚያስተባብር እና የሚመራ ነው።",
        phone: "+251 46 000 0001",
        address: "ቦዲቲ፣ ዋናው መንገድ፣ የከተማው አስተዳደር ህንፃ፣ 1ኛ ፎቅ"
      },
      finance: {
        name: "የገንዘብ ቢሮ",
        desc: "የከተማዋን በጀት፣ የፋይናንስ አስተዳደር እና የገቢ ስብስባን የሚቆጣጠር ቢሮ።",
        phone: "+251 46 000 0002",
        address: "ቦዲቲ፣ የከተማው አስተዳደር ህንፃ፣ 2ኛ ፎቅ"
      },
      land: {
        name: "የመሬት አስተዳደር",
        desc: "የከተማ መሬት አጠቃቀም፣ የመሬት ባለቤትነት እና የከተማ ፕላን ስራዎችን የሚያከናውን።",
        phone: "+251 46 000 0003",
        address: "ቦዲቲ፣ የከተማው አስተዳደር ህንፃ፣ ምድር ቤት"
      },
      trade: {
        name: "የንግድ ፈቃድ",
        desc: "ለንግድ ስራዎች ፈቃድ መስጠት፣ ማደስ እና የንግድ ቁጥጥር ስራዎችን የሚያከናውን።",
        phone: "+251 46 000 0004",
        address: "ቦዲቲ፣ የንግድ እና ኢንዱስትሪ ህንፃ"
      },
      health: {
        name: "የጤና ክፍል",
        desc: "የከተማዋን የጤና ተቋማት የሚያስተባብር እና የህዝብ ጤና ጥበቃ ስራዎችን የሚመራ።",
        phone: "+251 46 000 0005",
        address: "ቦዲቲ፣ የጤና ጣቢያ ግቢ"
      }
    },
    form: {
      title: "የቀጠሮ ማስያዣ ቅጽ",
      name: "ሙሉ ስም",
      phone: "ስልክ ቁጥር",
      date: "የቀጠሮ ቀን",
      reason: "የጉብኝት ምክንያት",
      submit: "ቀጠሮ ያዝ",
      success: "ቀጠሮዎ በተሳካ ሁኔታ ተይዟል!",
      error: "እባክዎ መረጃዎን በትክክል ያስገቡ።"
    },
    footer: {
      rights: "© 2024 ቦዲቲ ከተማ አስተዳደር። መብቱ በህግ የተጠበቀ ነው።",
      follow: "ይከተሉን"
    }
  },
  en: {
    nav: {
      home: "Home",
      offices: "Offices",
      mayor: "Mayor's Office",
      finance: "Finance Office",
      land: "Land Administration",
      trade: "Trade Licensing",
      health: "Health Department",
      contact: "Contact"
    },
    hero: {
      title: "Welcome to Boditi City Administration",
      subtitle: "Working to provide efficient and transparent services to our citizens.",
      explore: "Explore Services"
    },
    offices: {
      mayor: {
        name: "Mayor's Office",
        desc: "The Mayor's Office coordinates and directs the city's executive functions.",
        phone: "+251 46 000 0001",
        address: "Boditi, Main Road, City Admin Bldg, 1st Floor"
      },
      finance: {
        name: "Finance Office",
        desc: "The office responsible for the city's budget, financial management, and revenue collection.",
        phone: "+251 46 000 0002",
        address: "Boditi, City Admin Bldg, 2nd Floor"
      },
      land: {
        name: "Land Administration",
        desc: "Handles city land use, land ownership registration, and urban planning.",
        phone: "+251 46 000 0003",
        address: "Boditi, City Admin Bldg, Ground Floor"
      },
      trade: {
        name: "Trade Licensing",
        desc: "Responsible for issuing business licenses, renewals, and trade regulation.",
        phone: "+251 46 000 0004",
        address: "Boditi, Trade and Industry Building"
      },
      health: {
        name: "Health Department",
        desc: "Coordinates the city's health facilities and leads public health protection efforts.",
        phone: "+251 46 000 0005",
        address: "Boditi, Health Center Compound"
      }
    },
    form: {
      title: "Appointment Booking Form",
      name: "Full Name",
      phone: "Phone Number",
      date: "Appointment Date",
      reason: "Reason for Visit",
      submit: "Book Appointment",
      success: "Your appointment has been booked successfully!",
      error: "Please enter your information correctly."
    },
    footer: {
      rights: "© 2024 Boditi City Administration. All rights reserved.",
      follow: "Follow Us"
    }
  }
};
