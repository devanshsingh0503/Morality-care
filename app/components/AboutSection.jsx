import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section className={styles.aboutSection} id="about-us">
      
      {/* 1. Intro Block */}
      <div className={styles.splitBlock}>
        <div className={styles.textContent}>
          <div className={styles.badge}>Morality Home Care</div>
          <h2 className={styles.heading}>Your Trusted <span>Solution for NDIS Services</span></h2>
          <p className={styles.paragraph}>
            <strong>Morality Home Care</strong> stands out as a leading NDIS provider, committed to delivering empathetic care that enables individuals to enhance their health and well-being while fostering independence.
          </p>
          <p className={styles.paragraph}>
            We create personalised care plans that cater to the unique needs of each individual. Our team of highly qualified registered nurses and support workers offer comprehensive, customised support guided by our fundamental values of respect, honesty, and confidentiality.
          </p>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/trusted-ndis-providers-burwood-heights.jpg" alt="Compassionate Care support" className={styles.image} />
        </div>
      </div>

      {/* 2. Services Offer Block (Reverse) */}
      <div className={`${styles.splitBlock} ${styles.reverse}`}>
        <div className={styles.textContent}>
          <h2 className={styles.heading}>What services <span>do we offer?</span></h2>
          <p className={styles.paragraph}>Our extensive range of services includes:</p>
          <ul className={styles.checkListTwoCol}>
            <li><CheckIcon /> Accommodation/Tenancy (0101)</li>
            <li><CheckIcon /> Assist Access/Maintain Employment (0102)</li>
            <li><CheckIcon /> Assist-Life Stage Transition (0106)</li>
            <li><CheckIcon /> Assist-Personal Activities (0107)</li>
            <li><CheckIcon /> Assist-Travel/Transport (0108)</li>
            <li><CheckIcon /> Daily Tasks/Shared Living (0115)</li>
            <li><CheckIcon /> Innov Community Participation (0116)</li>
            <li><CheckIcon /> Development-Life Skills (0117)</li>
            <li><CheckIcon /> Household Tasks (0120)</li>
            <li><CheckIcon /> Participate Community (0125)</li>
            <li><CheckIcon /> Group/Centre Activities (0136)</li>
          </ul>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/ndis-sil-providers-perth.jpg" alt="NDIS services" className={styles.image} />
        </div>
      </div>

      {/* 3. Banner */}
      <div className={styles.banner}>
        <h3 className={styles.bannerTitle}>We Primarily Aim to Provide Support to Participants By Keeping Them & Their Needs at the Forefront</h3>
        <p className={styles.bannerText}>
          As your trusted and reliable NDIS provider, our primary goal is to make a difference in your life by properly addressing your comfort and safety needs. With us, you can expect yourself to live your life in a fairer, easier, and more involved manner.
        </p>
      </div>

      {/* 4. Why Choose Us Block */}
      <div className={styles.splitBlock}>
        <div className={styles.textContent}>
          <h2 className={styles.heading}>Why Choose <span>Morality Home Care?</span></h2>
          <p className={styles.paragraph}>
            As a registered NDIS provider, we maintain the highest standards of care and compliance. We are dedicated to making your journey to independence smooth and empowering. Here are a few more reasons families choose us:
          </p>
          <ul className={styles.checkList}>
            <li><CheckIcon /> We have a highly qualified and specialised team of support workers with a compassionate approach to care.</li>
            <li><CheckIcon /> We take a person-centred approach to NDIS care and support in order to properly address your unique needs.</li>
            <li><CheckIcon /> We are available 24/7 to resolve your queries and provide you with assistance.</li>
            <li><CheckIcon /> We always keep you at the forefront when planning a support solution for you.</li>
            <li><CheckIcon /> We are committed to quality and excellence whenever it comes to serving you.</li>
          </ul>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/ndis-plan-management.jpg" alt="Why choose us" className={styles.image} />
        </div>
      </div>

      {/* 5. Values & Mission Block (Reverse) */}
      <div className={`${styles.splitBlock} ${styles.reverse}`}>
        <div className={styles.textContent}>
          <h2 className={styles.heading}>Value <span>Statement</span></h2>
          <p className={styles.paragraph}>
            Our values consistently revolve around NDIS participants, their families or guardians, and our staff.
          </p>
          <ul className={styles.valueList}>
            <li>
              <CheckIcon /> 
              <span><strong>Respect</strong> – We have full respect for the views, decisions, and opinions of participants.</span>
            </li>
            <li>
              <CheckIcon /> 
              <span><strong>Honesty</strong> – We strive to be trustworthy and truthful.</span>
            </li>
            <li>
              <CheckIcon /> 
              <span><strong>Privacy and Confidentiality</strong> – This is of the utmost importance as outlined in our Privacy and Confidentiality Policy and Procedure.</span>
            </li>
            <li>
              <CheckIcon /> 
              <span><strong>Development and Improvement</strong> – We identify, with your help, areas for development. We'll always value your feedback!</span>
            </li>
            <li>
              <CheckIcon /> 
              <span><strong>Passion</strong> – Every member of staff is passionate about the work that they do and considers all our participants a part of our family.</span>
            </li>
          </ul>

          <h2 className={styles.heading} style={{ marginTop: '45px' }}>Mission <span>Statement</span></h2>
          <p className={styles.paragraph}>
            We are on a mission to provide every participant with the utmost care and high-quality disability services and transform their lives for the better. You matter to us!
          </p>
        </div>
        <div className={styles.imageContent}>
          <img src="/images/trusted-ndis-providers-burwood-heights.jpg" alt="Mission and values" className={styles.image} />
        </div>
      </div>

    </section>
  );
}

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );
}
