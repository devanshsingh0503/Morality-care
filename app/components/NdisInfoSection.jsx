import styles from './NdisInfoSection.module.css';
import SlideIn from './SlideIn';

const imageOne = '/images/ndis-plan-management.jpg';
const imageTwo = '/images/trusted-ndis-providers-burwood-heights.jpg';
const imageThree = '/images/ndis-sil-providers-perth.jpg';
const imageFour = '/wp-content/uploads/2025/08/Two-Women-Share-a-Supportive-Embrace.webp';

function FramedImage({ src, alt }) {
  return (
    <div className={styles.imageFrame}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
    </div>
  );
}

export default function NdisInfoSection() {
  return (
    <section className={styles.infoSection} id="ndis-information" aria-label="NDIS information">
      <SlideIn direction="left" duration="0.7s">
        <div className={`${styles.row} ${styles.firstRow}`}>
          <FramedImage
            src={imageOne}
            alt="Support worker assisting an NDIS participant at home"
          />

          <div className={styles.copy}>
            <h2>How Do We Assist You as a Registered NDIS Provider?</h2>
            <p>
              As a registered <strong>NDIS</strong> provider, we strive to help participants reach
              their goals. If you are a recipient, we will walk you through the NDIS, its importance,
              the approval process and the eligibility for your convenience. This way, you can
              navigate your journey seamlessly and take control of your choice.
            </p>
            <p>Let us now give you an overview of what we do.</p>
            <h3>What is the NDIS?</h3>
            <p>
              The National Disability Insurance Scheme (NDIS) is here to assist you or your loved one
              with permanent or significant disabilities. It includes funding for essential services,
              therapies, and daily living assistance. It empowers participants to achieve independence
              and personal goals. At Morality Home Care, we are here to help you make the most of your
              plans.
            </p>
          </div>
        </div>
      </SlideIn>

      <SlideIn direction="right" duration="0.7s">
        <div className={styles.row}>
          <div className={styles.copy}>
            <h3>Why is NDIS Important?</h3>
            <p>
              The NDIS is vital because it includes tailored supports that improve your quality of life
              and help you achieve independence and community participation. In this domain, we help
              participants access the right assistance to live confidently.
            </p>
            <h3>NDIS Approval Process</h3>
            <p>
              To apply for NDIS, you need to submit your details to the NDIA. Once approved, a
              personalised plan with funding will be created. Next, you can choose providers to deliver
              services. We have experienced NDIS support workers ready to help you live an enriching
              life.
            </p>
          </div>

          <FramedImage
            src={imageTwo}
            alt="Support coordinator reviewing NDIS plan details with participant"
          />
        </div>
      </SlideIn>

      <SlideIn direction="left" duration="0.7s">
        <div className={styles.row}>
          <FramedImage
            src={imageThree}
            alt="NDIS support worker helping a participant with paperwork"
          />

          <div className={styles.copy}>
            <h3>NDIS Eligibility</h3>
            <p>
              To qualify for the NDIS, individuals need to be under 65, and have to be permanent
              Australian citizens or hold an eligible residency status. They should have a significant
              disability that affects their daily activities. At <strong>Morality Home Care</strong>,
              we help understand these criteria and prepare applications to make the process easier.
            </p>
            <h3>What Do Our Disability Service Providers Do?</h3>
            <p>
              Our disability service providers deliver personalised care, including nursing,
              community participation, daily living support, supported independent living, and plan
              management guidance.
            </p>
          </div>
        </div>
      </SlideIn>

      <SlideIn direction="right" duration="0.7s">
        <div className={`${styles.row} ${styles.lastRow}`}>
          <div className={styles.copy}>
            <h2>Trusted NDIS Provider - Morality Home Care</h2>
            <p>
              As an NDIS provider, we are committed to elevating the lives of the individuals we
              serve. The requirements of every participant are different. So, we work with them, take
              the time to understand their needs and assist them in their journey. This is why, with
              <strong> Morality Home Care</strong>, you or your loved one is always in safe hands.
            </p>
            <p>
              As part of NDIS support, we tailor our services to add convenience in your life. We will
              determine your challenges and help you overcome them so you can live independently and
              cherish every moment.
            </p>
          </div>

          <FramedImage
            src={imageFour}
            alt="Two women sharing a supportive embrace"
          />
        </div>
      </SlideIn>
    </section>
  );
}
