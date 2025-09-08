// components/Concerts/concertConfig.js
// galleryImages
import img1 from "../../public/gallery/b1.jpg";
import img2 from "../../public/gallery/b2.jpg";
import img3 from "../../public/gallery/b3.jpg";
import img4 from "../../public/gallery/b4.jpg";
import img9 from "../../public/gallery/c1.jpg";
import img10 from "../../public/gallery/c2.jpg";
import img11 from "../../public/gallery/c3.jpg";
import img12 from "../../public/gallery/c4.jpg";
// import img4 from "../../public/gallery/b4.jpg";

// team images
import img5 from "../../public/gallery/a1.jpg";
import img6 from "../../public/gallery/a2.jpg";
import img7 from "../../public/gallery/a3.jpg";
import img8 from "../../public/gallery/a4.jpg";
// import img5 from "../../public/gallery/a1.jpg";
// داده‌های کنسرت‌ها (انگلیسی)
export const concertsData = [
  {
    year: "1991-1998",
    image: "/Rectangle 2 (1).png",
    description:
      "Berlin, London, Los Angeles, Düsseldorf, Oslo, Denmark, Frankfurt, Cologne, Berkeley, Stanford, Vancouver, Paris, Toronto, Rome, Vienna, Portland, Atlanta, New York, Washington, Chicago, Tehran",
    alignment: "end",
    galleryImages: [img1, img2, img3, img4] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "2008",
    image: "/Rectangle 2.png",
    description:
      "Berlin, London, Los Angeles, Düsseldorf, Oslo, Denmark, Frankfurt, Cologne, Berkeley, Stanford, Vancouver, Paris, Toronto, Rome, Vienna, Portland, Atlanta, New York, Washington, Chicago, Tehran",
    alignment: "start",
    galleryImages: [img9, img10, img11, img12] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "2009",
    image: "/Rectangle 2 (1).png",
    description:
      "Berlin, London, Los Angeles, Düsseldorf, Oslo, Denmark, Frankfurt, Cologne, Berkeley, Stanford, Vancouver, Paris, Toronto, Rome, Vienna, Portland, Atlanta, New York, Washington, Chicago, Tehran",
    alignment: "end",
    galleryImages: [img1, img2, img3, img4] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "2010",
    image: "/Rectangle 2.png",
    description:
      "Berlin, London, Los Angeles, Düsseldorf, Oslo, Denmark, Frankfurt, Cologne, Berkeley, Stanford, Vancouver, Paris, Toronto, Rome, Vienna, Portland, Atlanta, New York, Washington, Chicago, Tehran",
    alignment: "start",
    galleryImages: [img9, img10, img11, img12] ,
    teamImages: [img5, img6, img7, img8] 
  },
];

// داده‌های کنسرت‌ها (فارسی)
export const concertsDataFa = [
  {
    year: "۱۹۹۱-۱۹۹۸",
    image: "/Rectangle 2 (1).png",
    description:
      "برلین، لندن، لس‌آنجلس، دوسلدورف، اسلو، دانمارک، فرانکفورت، کلن، برکلی، استنفورد، ونکوور، پاریس، تورنتو، رم، وین، پورتلند، آتلانتا، نیویورک، واشنگتن، شیکاگو، تهران",
    alignment: "end",
    galleryImages: [img1, img2, img3, img4] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "۲۰۰۸",
    image: "/Rectangle 2.png",
    description:
      "برلین، لندن، لس‌آنجلس، دوسلدورف، اسلو، دانمارک، فرانکفورت، کلن، برکلی، استنفورد، ونکوور، پاریس، تورنتو، رم، وین، پورتلند، آتلانتا، نیویورک، واشنگتن، شیکاگو، تهران",
    alignment: "start",
    galleryImages: [img9, img10, img11, img12] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "۲۰۰۹",
    image: "/Rectangle 2 (1).png",
    description:
      "برلین، لندن، لس‌آنجلس، دوسلدورف، اسلو، دانمارک، فرانکفورت، کلن، برکلی، استنفورد، ونکوور، پاریس، تورنتو، رم، وین، پورتلند، آتلانتا، نیویورک، واشنگتن، شیکاگو، تهران",
    alignment: "end",
    galleryImages: [img1, img2, img3, img4] ,
    teamImages: [img5, img6, img7, img8] 
  },
  {
    year: "۲۰۱۰",
    image: "/Rectangle 2.png",
    description:
      "برلین، لندن، لس‌آنجلس، دوسلدورف، اسلو، دانمارک، فرانکفورت، کلن، برکلی، استنفورد، ونکوور، پاریس، تورنتو، رم، وین، پورتلند، آتلانتا، نیویورک، واشنگتن، شیکاگو، تهران",
    alignment: "start",
    galleryImages: [img9, img10, img11, img12],
    teamImages: [img5, img6, img7, img8]  
  },
];

// Variants برای انیمیشن خروج
export const exitVariants = {
  left: { x: "-100%", opacity: 0 },
  right: { x: "100%", opacity: 0 },
  up: { y: "-100%", opacity: 0 },
  down: { y: "100%", opacity: 0 },
};

// Variants برای انیمیشن منو
export const menuVariants = {
  hidden: { y: "-100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: {
    y: "-100%",
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};
