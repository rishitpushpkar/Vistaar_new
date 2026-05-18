import { useState } from "react";
import "../styles/Home.css";
import Accordion from "../components/Accordian/Customaccordion";
import aboutUs from "../assets/images/aboutUs.svg";
import { useNavigate } from "react-router-dom";
import whyUs from "../assets/images/whyUs.svg";
import ChooseUsCard from "../components/Card/ChooseUsCard/ChooseUsCard";
import BlogCard from "../components/Card/BlogCard/BlogCard";
import { blogs } from "../utils/Constant";
import CustomSlider from "../components/Slider/CustomSlider";

export default function Home() {
  const [expandedAccordion, setExpandedAccordion] = useState(null);
  const navigate = useNavigate();

  const handleAccordionChange = (accordionId) => {
    setExpandedAccordion(accordionId);
  };

  const parseCustomDate = (dateStr) => {
    // Remove ordinal suffixes
    const cleanDateStr = dateStr.replace(/(\d+)(th|st|nd|rd)/, "$1");
    // Convert to Date object
    return new Date(cleanDateStr);
  };

  const getLatestBlogs = () => {
    return blogs.sort((a, b) => {
      // Use parsed dates for comparison
      return parseCustomDate(b.blogTime) - parseCustomDate(a.blogTime);
    });
  };

  const latestBlogs = getLatestBlogs().slice(0, 4);

  console.log(getLatestBlogs());

  return (
    <>
      <main className="mainContainer">
        <section className="heroSection">
          <div className="wrapper">
            <article>
              <h1>Adapt</h1>
              <h1>Innovate</h1>
              <h1>Deliver</h1>
            </article>

            <div>
              <p>
                Join the many tech companies who choose us as their go-to team
                for: crafting strategic briefs, design roadmaps, UX prototypes
                and branding
              </p>
            </div>
            {/* <button className="contactBtn ">Contact Us</button> */}
          </div>
        </section>

        <div className="brandSliderContainer">
          <div className="overlay"></div>

          <CustomSlider
            slidesToShow={7}
            mask={true}
            sliderName="brandSlider"
            slideSpeed={4000}
            pauseOnHover={false}
            swipeToSlide={false}
            breakpointSlidesToShow={{ lg: 4, md: 3, sm: 2 }}
          />
        </div>
        <section className="aboutSection">
          <figure>
            <img src={aboutUs} alt="Abstract" />
          </figure>
          <article>
            <h1>About Us</h1>
            <p>
              At Vistaar WebX, many other enterprises and small to midsize
              businesses are just a few of the most popular and rapidly
              expanding companies we&apos;ve helped in branding. Our results are
              exceptional. Others may focus on templated approaches or design,
              but we in full-proof marketing strategies and brand development.
              We have catered to more than 30 clients where we demonstrate the
              effectiveness and accountability of our methodology. Since 2020,
              we have developed more than 40–50 effective campaigns in a variety
              of distinctive industry categories. Each of our campaigns is
              documented in our methodology data files, providing assurance
              about the specific strategies and tactics that produce results in
              each vertical.
            </p>
            <div>
              <button className="aboutBtn" onClick={() => navigate("/about")}>
                Know More
              </button>
            </div>
          </article>
        </section>
        <section className="whyUsContainer">
          <article>
            <h1>Why Choose Us ?</h1>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut,
              fugiat. Impedit dignissimos facilis beatae. Ipsa nihil, et porro
              quia repellat velit, dolorum dicta enim beatae animi pariatur id,
              reprehenderit excepturi.
            </p>
            <div className="chooseUsCardsBox">
              {Array.from({ length: 4 }, (_, index) => {
                return <ChooseUsCard key={index} />;
              })}
            </div>
          </article>
          <figure>
            <img src={whyUs} alt="" />
          </figure>
        </section>

        <section className="qouteBox">
          <figure>
            <blockquote>
              A brand for a company is like a reputation for a person. You earn
              reputation by trying to do hard things well.
            </blockquote>
            <figcaption>&mdash; Jeff Bezos</figcaption>
          </figure>
        </section>
        <section className="blogSectionContainer">
          <h1 className="blogSectionHeading" onClick={() => navigate("/blogs")}>
            Our Blogs
          </h1>
          <div className="blogSection">
            {latestBlogs.map((blog, index) => {
              return (
                <BlogCard
                  key={index}
                  title={blog.blogTitle}
                  description={blog.blogDescription}
                  picture={blog.blogPicture}
                  tags={blog.blogTags}
                  time={blog.blogTime}
                />
              );
            })}
          </div>
          <div>
            <button onClick={() => navigate("/blogs")}>For more &rarr;</button>
          </div>
        </section>

        <section className="accordionSection">
          <div>
            <h1 className="text-[30px] md:text-[40px] lg:text-[50px] xl:text-[65px]">
              DEEP INTO{" "}
              <span
                className={`${expandedAccordion === 1 ? "text-red-500" : ""} ${
                  expandedAccordion === 4 ? "text-red-500" : ""
                } `}
              >
                BRAND EXPERIENCE
              </span>
              , <br />
              <span
                className={`${
                  expandedAccordion === 2 ? "text-green-500" : ""
                } ${expandedAccordion === 4 ? "text-green-500" : ""}`}
              >
                WEB PRESENCE{" "}
              </span>
              AND{" "}
              <span
                className={`${expandedAccordion === 3 ? "text-blue-500" : ""} ${
                  expandedAccordion === 4 ? "text-blue-500" : ""
                }`}
              >
                DIGITAL PRODUCTS
              </span>
            </h1>
          </div>
          <div>
            <Accordion onAccordionChange={handleAccordionChange} />
          </div>
        </section>
        <section>
          <CustomSlider
            slidesToShow={4}
            pauseOnHover={true}
            breakpointSlidesToShow={{ lg: 2, md: 2, sm: 1 }}
            mask={false}
            slideSpeed={10000}
            swipeToSlide={true}
            sliderName="testimonialSlider"
          />
        </section>
      </main>
    </>
  );
}
