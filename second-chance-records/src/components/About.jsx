const FEATURES = [
  {
    icon: <path d="M9 18V5l12-2v13"/>,
    circles: [<circle key="a" cx="6" cy="18" r="3"/>, <circle key="b" cx="18" cy="16" r="3"/>],
    title: 'Listening Station',
    desc: 'Two turntables ready for you to spin anything in the shop before you buy.',
  },
  {
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>,
    title: 'Fresh Sleeves',
    desc: 'Every used record gets an ultrasonic clean and a brand new anti-static inner sleeve.',
  },
  {
    icon: <><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></>,
    title: 'Handwritten Notes',
    desc: "You'll find my personal thoughts and recommendations on sticky notes all over the bins.",
  },
  {
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    title: 'Community Space',
    desc: 'A safe, welcoming space for everyone in the neighborhood.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder */}
          <div className="fade-in">
            <div className="bg-cream-200 rounded-2xl aspect-[4/5] flex items-center justify-center relative overflow-hidden">
              <div className="text-center p-8">
                <svg className="w-24 h-24 mx-auto mb-4 text-terra" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z"/>
                  <path d="M12 2a10 10 0 0 0-7.07 17.07A10 10 0 0 0 12 22a10 10 0 0 0 7.07-2.93A10 10 0 0 0 12 2Z"/>
                  <path d="M5.12 17.55A7 7 0 0 1 12 14a7 7 0 0 1 6.88 3.55"/>
                </svg>
                <p className="text-ink/40 text-sm italic font-serif">Photo of Tasha</p>
                <p className="text-ink/30 text-xs mt-1">(Replace with actual photo)</p>
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="fade-in">
            <h2 className="font-serif text-4xl font-bold mb-2">Hi, I'm Tasha.</h2>
            <p className="text-terra font-medium mb-6">Owner & Founder of Second Chance Records</p>
            <div className="space-y-4 text-ink/70 leading-relaxed">
              <p>Growing up in Portland, I spent my weekends digging through crates at dusty shops, finding magic in forgotten albums. But I also saw how hard it was for people in my community to find their footing after making mistakes.</p>
              <p>I opened Second Chance Records with a simple idea: that music has the power to heal, and that everyone deserves a place where they can start fresh.</p>
              <p>This shop is my way of bringing those two worlds together. It's a space where the vinyl is cleaned with care, and where the people are treated with dignity, no matter their past. Whether you're a serious collector or just looking for that one song your dad used to play, you're welcome here.</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-cream-50 rounded-2xl p-6 text-center fade-in">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-terra/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-terra" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {f.icon}
                  {f.circles}
                </svg>
              </div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-ink/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
