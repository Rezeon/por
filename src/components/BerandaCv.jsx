import { motion } from "framer-motion";
import DecryptedText from "./DecryptedText";

export default function BerandaCv() {
  const links = [
    { href: "https://github.com/Rezeon", label: "GitHub ^" },
    { href: "https://www.instagram.com/reno.w2/", label: "Instagram ^" },
    {
      href: "https://www.linkedin.com/in/rheyno-fernando-2764062b2",
      label: "LinkedIn ^",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 h-full w-full p-4 justify-end">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full md:w-[60%] lg:w-[60%] h-[90%] font-mono text-white p-4"
      >
        <h1 className="text-4xl font-extrabold mb-4">Haii, I am Rheyno</h1>
        <DecryptedText
          text="Hello! I m Rheyno Fernando, a Full-Stack Developer & Data Scientist a passion for building dynamic, responsive, and user-friendly web applications."
          speed={100}
          maxIterations={20}
          characters="ABCD1234!?"
          className="revealed"
          parentClassName="all-letters"
          encryptedClassName="encrypted"
          animateOn="view"
          revealDirection="center"
        />
        <h2 className="text-2xl font-semibold mb-3">Find Me</h2>
        <div className="flex gap-2 space-y-2">
          {links.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, x: 5 }} // 👉 efek hover: sedikit membesar + geser kanan
              transition={{ type: "spring", stiffness: 300 }}
              className="inline-block underline-offset-2 hover:underline"
            >
              {item.label}
            </motion.a>
          ))}
        </div>
        <div className="group border-l-4 overflow-y-auto border-red-600 bg-red-600/5 p-4 my-4 rounded-r-lg transition-all hover:bg-red-600/10">
          <p className="text-red-500 font-black text-sm uppercase tracking-wider mb-2">
            !! Anti-Scam Warning
          </p>

          <p className="text-gray-300 text-sm italic leading-relaxed">
            "Any contact information obtained outside of my official Instagram or LinkedIn is NOT me.
            Please stay vigilant against impersonators using my portfolio for fraudulent activities."
          </p>

          <div className=" p-2 bg-red-600/20 border border-red-600/50 rounded-md">
            <p className="text-xs text-red-400 font-bold uppercase">Known Scammer Number:</p>
            <code className="text-white font-mono font-bold text-lg">
              +62 882-7620-8747
            </code>
            <p className="text-[11px] text-gray-400 border-t border-red-600/20 pt-2 leading-tight">
              <span className="text-red-500 font-bold">DISCLAIMER:</span> I am not responsible for any losses or damages resulting from interactions with unauthorized numbers or scammers.
            </p>
          </div>
        </div>
        
      </motion.div>
    </div>
  );
}
