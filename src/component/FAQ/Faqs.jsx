import React, { useState } from 'react'
import {faqsData} from './Data'
import Faq from './Faq';
const Faqs = () => {
    const [faqs, setFaqs] = useState(faqsData);
  return (
    <main>
        <section>
            <h2>FAQs</h2>
           {faqs.map(faq => <Faq key={faq.id} {...faq}/>)}
        </section>
    </main>
  )
}

export default Faqs
