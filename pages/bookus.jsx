import { motion } from 'framer-motion';

export default function BookUs() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Book XP_THUMBNAILS
      </motion.h1>

      <p className="text-center text-lg text-gray-300 mb-12">
        Ready to boost your content with eye-catching thumbnails? Choose a plan below and let's get started!
      </p>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Basic Pack",
            price: "₹499",
            features: ["3 Thumbnails", "Delivery in 2 Days", "Revisions: 1"],
          },
          {
            title: "Pro Pack",
            price: "₹999",
            features: ["7 Thumbnails", "Priority Delivery", "Revisions: 2", "Custom Style"],
          },
          {
            title: "Ultimate Pack",
            price: "₹1499",
            features: ["15 Thumbnails", "Express Delivery", "Unlimited Revisions", "Channel Branding"],
          },
        ].map((plan, i) => (
          <motion.div
            key={i}
            className="bg-gray-800 rounded-xl p-6 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">{plan.title}</h3>
            <p className="text-3xl font-extrabold mb-4">{plan.price}</p>
            <ul className="text-gray-300 mb-6 space-y-2">
              {plan.features.map((feature, j) => (
                <li key={j}>✔️ {feature}</li>
              ))}
            </ul>
            <a
              href="https://wa.me/91XXXXXXXXXX" // Replace with your WhatsApp or contact link
              className="block bg-yellow-400 text-black text-center font-semibold py-2 px-4 rounded-full hover:bg-yellow-300 transition"
            >
              Book Now
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
