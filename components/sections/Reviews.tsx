"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

// Copied from the JMedia Creations Google Business Profile (all reviews are 5 stars).
// To add a new review, add an entry to this list; keep `brand` to "Google Review" or the reviewer's business.
const GOOGLE_PROFILE_URL = "https://www.google.com/maps/search/?api=1&query=JMedia+Creations+Gqeberha";

const reviews = [
  {
    text: "We've worked with JP on a number of video projects for TDP SA Chartered Accountants & Auditors, and it's been a pleasure every time. JP is incredibly easy to work with, flexible, responsive, and always willing to share practical advice to get the best result. He delivers quickly, and the content he creates is engaging, professional and perfectly suited to today's social media platforms. As someone responsible for marketing in a professional services firm, I especially appreciate his ability to create content that feels fresh and modern without trying too hard or losing sight of our brand. I would highly recommend JP to businesses of any size looking for high-quality video content and excellent service.",
    author: "Dr Annemarie Barnard",
    brand: "Marketing Manager, TDP SA Chartered Accountants & Auditors"
  },
  {
    text: "JP has such an incredible eye for capturing the moments that matter. JMedia Creations doesn't just take photos and video, they capture the emotion, energy and little moments that make the memories so special. JP has a real gift for making you feel the moment all over again through his work. We're so grateful for the passion, creativity and care he puts into everything he does. Absolutely incredible photography and videography. Highly recommend JMedia Creations!",
    author: "Teneille Pratt",
    brand: "Google Review"
  },
  {
    text: "JP was absolutely brilliant! We (Pin High Club) recently hosted a golf tour at the St Francis Links with a group of 12 golfers, and he elevated the tour to a different level thanks to the quality of his videography skills! Nothing was too much for him and we highly recommend him for any event!",
    author: "Sean Lunnon",
    brand: "Pin High Club"
  },
  {
    text: "We asked JP to film/shoot our doubles Hyrox race in CPT two weekends ago and all I can say is WOW! He has also shot multiple sessions at the gym we attend and honestly he's never missed a beat. Not just talented but also brings such a fun vibes to his shoots!! 10/10 🙏🏼",
    author: "Kayla Hoffmann",
    brand: "Google Review"
  },
  {
    text: "A big thank you to JP from JMedia Creations for capturing our annual work event! The photos and video turned out amazing and really captured the fun, atmosphere and special moments of the day. It's great to have these memories to look back on. Great service, easy to work with and fantastic results. Would definitely recommend JMedia Creations! Thanks again for capturing the day so beautifully!",
    author: "Haydi Schultz",
    brand: "Vinimark The Wine Company"
  },
  {
    text: "I enjoyed working with JP! He has a can-do attitude and delivered all assets on the same day as the event he filmed and photographed for me. I intend on working with him again on another upcoming project.",
    author: "Carmen Doyle",
    brand: "Google Review"
  },
  {
    text: "We've worked with JP on multiple occasions and his work always hits the brief! From workouts and fitness events to club runs, he manages to capture the movement and atmosphere of the event so well! We recently worked with him on a gym-based event where he had to manage taking footage of multiple heats of athletes, content of the process and registration as well as represent the different brands and venue. He managed to do all of this with ease in a tight timeframe and congested setting, handing over photos that really showed off all the best parts and represented each athlete. Our team highly recommends working with JP and hope to use him for all our future events!",
    author: "Aimee Taylor",
    brand: "Google Review — Local Guide"
  },
  {
    text: "Absolutely loved our hyrox photos and reel from JP. He captured the day perfectly and the quality of his work is incredible. So grateful to have these memories to look back on. Highly recommend!",
    author: "Tamryn Croucamp",
    brand: "Google Review"
  },
  {
    text: "JP did a video of a tasting for us. Working with him was easy, he was very accommodating with our edits and offered good advice. He was prepared to travel and his prices were competitive. We look forward to working with him again",
    author: "Rebecca Roche",
    brand: "Google Review"
  },
  {
    text: "JP is one of the best I've ever experienced!! He's professionalism and quality of work stands out! Anyone would be lucky to have work done by him",
    author: "Dylan Scholtz",
    brand: "Google Review"
  },
  {
    text: "It was a breeze working with JMedia, he brought all my ideas to life and made it better. He is easy going and is willing to do the best to meet your needs. Definitely Recommend for all your photography and social media needs.",
    author: "Tiana",
    brand: "Google Review"
  },
  {
    text: "Very engaging and passionate about what he does. Will definitely use again and encourage people to do the same. Thank you for being so professional aswell.",
    author: "Lance Reynolds",
    brand: "Google Review"
  },
  {
    text: "Honestly one of the best photographers/videographers in the Eastern Cape at the moment. Helped me out amazingly with a project I was putting together!",
    author: "Liam Fouche",
    brand: "Google Review"
  },
  {
    text: "Professional & talented. Would suggest to help with all photography & videography. Pleasure to work with.",
    author: "Hishaan Bhana",
    brand: "Google Review"
  },
  {
    text: "Amazing work 👏",
    author: "Bilal Ali",
    brand: "Google Review"
  },
  {
    text: "Phenomenal",
    author: "Ewald Rossouw",
    brand: "Google Review"
  }
];

export const Reviews = () => {
  return (
    <section className="py-24 md:py-40 bg-black overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 md:mb-20">
        <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">Testimonials</span>
        <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-white mt-4 uppercase">
          5.0 ★ Rated on Google
        </h2>
        <p className="mt-4 text-sm md:text-base uppercase tracking-widest text-neutral-500">
          {reviews.length} reviews ·{" "}
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-white transition-colors">
            Read them on Google ↗
          </a>
        </p>
      </div>

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          // ~18s per card keeps the scroll speed readable however many reviews there are
          transition={{ duration: reviews.length * 18, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 md:gap-10 shrink-0"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div key={i} className="w-[85vw] md:w-[800px] bg-neutral-900/40 p-8 md:p-16 border border-white/5 flex flex-col justify-between whitespace-normal">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star key={starIndex} className="w-4 h-4 md:w-5 md:h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className={review.text.length > 200 ? "text-base md:text-xl font-normal text-neutral-300 leading-relaxed" : "text-lg md:text-3xl font-medium tracking-tight text-neutral-300 leading-tight"}>
                  &quot;{review.text}&quot;
                </p>
              </div>
              <div className="mt-8 md:mt-12 flex flex-col">
                <span className="text-white font-bold text-base md:text-lg uppercase tracking-tight">{review.author}</span>
                <span className="text-neutral-500 text-[10px] md:text-sm uppercase tracking-widest">{review.brand}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
