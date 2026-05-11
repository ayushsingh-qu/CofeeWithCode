import React from 'react'

const CourseCard = () => {
  // 10 Dummy API Data
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Dev",
      description: "Learn React, Node.js, MongoDB & build projects.",
      logo: "💻",
      price: "₹1,999",
      duration: "3 Months",
      purchase: "1,245 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    },
    {
      id: 2,
      title: "Data Structures & Algo",
      description: "Master DSA for placements & coding interviews.",
      logo: "📘",
      price: "₹1,499",
      duration: "2 Months",
      purchase: "980 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    },
    {
      id: 3,
      title: "UI UX Design Mastery",
      description: "Learn Figma, wireframing and premium UI systems.",
      logo: "🎨",
      price: "₹2,299",
      duration: "4 Months",
      purchase: "756 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800&q=80",
    },
    {
      id: 4,
      title: "Python for Beginners",
      description: "Start coding with Python and automation.",
      logo: "🐍",
      price: "₹999",
      duration: "1.5 Months",
      purchase: "2,045 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    },
    {
      id: 5,
      title: "AI & Machine Learning",
      description: "Build ML models with Python & TensorFlow.",
      logo: "🤖",
      price: "₹3,499",
      duration: "5 Months",
      purchase: "645 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    },
    {
      id: 6,
      title: "Android App Dev",
      description: "Create mobile apps using Kotlin & Firebase.",
      logo: "📱",
      price: "₹2,499",
      duration: "3 Months",
      purchase: "842 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    },
    {
      id: 7,
      title: "Cyber Security",
      description: "Learn ethical hacking & network security.",
      logo: "🔐",
      price: "₹2,999",
      duration: "4 Months",
      purchase: "710 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    },
    {
      id: 8,
      title: "Cloud Computing AWS",
      description: "Deploy apps on AWS, Docker & CI/CD.",
      logo: "☁️",
      price: "₹2,799",
      duration: "3 Months",
      purchase: "532 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    },
    {
      id: 9,
      title: "Video Editing Pro",
      description: "Master Premiere Pro & After Effects.",
      logo: "🎬",
      price: "₹1,699",
      duration: "2 Months",
      purchase: "903 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    },
    {
      id: 10,
      title: "Digital Marketing",
      description: "SEO, Ads, Branding & Growth strategies.",
      logo: "📈",
      price: "₹1,899",
      duration: "2.5 Months",
      purchase: "1,110 Students",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto p-4">
      {courses.map((course) => (
        <div
          key={course.id}
          className="w-72 shrink-0 rounded-3xl overflow-hidden border"
          style={{
            background: "var(--bg-card2)",
            borderColor: "var(--base-border)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-40 w-full object-cover"
          />

          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="h-12 w-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{
                  background: "var(--bg-btn1)",
                  color: "white",
                }}
              >
                {course.logo}
              </div>

              <h2
                className="text-lg font-bold"
                style={{ color: "var(--text-title)" }}
              >
                {course.title}
              </h2>
            </div>

            <p
              className="text-sm mb-4 line-clamp-2"
              style={{ color: "var(--text-body)" }}
            >
              {course.description}
            </p>

            <div className="flex justify-between text-sm mb-4">
              <span style={{ color: "var(--secondary-color)" }}>
                ⏳ {course.duration}
              </span>

              <span style={{ color: "var(--text-muted)" }}>
                👨‍🎓 {course.purchase}
              </span>
            </div>

            <h3
              className="text-2xl font-bold mb-4"
              style={{ color: "var(--primary-color)" }}
            >
              {course.price}
            </h3>

            <button
              className="w-full py-3 rounded-2xl font-semibold"
              style={{
                background: "var(--bg-btn1)",
                color: "white",
              }}
            >
              Purchase Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseCard
