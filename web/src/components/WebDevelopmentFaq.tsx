import { Icon } from "./Icon";

const groups = [
  {title:"Unique Services", tone:"purple", icon:"stack", items:[
    ["What makes your web app development services unique?", "We focus on building scalable, maintainable and responsive applications around your business goals, using a structured development process and technologies suited to the project."],
    ["Are your services suitable for large-scale enterprise web applications?", "We can plan applications with modular architecture, data access controls and integration requirements. The final approach depends on the project's scale, constraints and agreed scope."],
    ["What are the benefits of outsourcing web app development to PyOps?", "An external development team can help with architecture, delivery and maintenance while giving you access to a wider range of technical skills and a defined project workflow."],
  ]},
  {title:"Technology & Tools", tone:"blue", icon:"code", items:[
    ["What technologies do you recommend for scalable web applications?", "We select tools based on your performance, data, hosting and maintenance requirements. React, Next.js, Node.js, Python and PostgreSQL are examples of options we can evaluate."],
    ["Can your team handle technologies specific to our web application?", "We review your current stack, documentation and integration requirements during discovery to determine whether the needed expertise and tools are available."],
    ["Do your services include web application modernization for legacy systems?", "Yes. We assess the existing application, identify migration risks and propose incremental improvements or a modernization plan."],
    ["How do you integrate web applications with existing systems or third-party services?", "We review available APIs, authentication, data mapping and error handling, and test integrations against the agreed requirements."],
  ]},
  {title:"Quality & Security", tone:"green", icon:"shield", items:[
    ["How do you ensure quality and security throughout development?", "We plan functional, responsive, performance and security checks appropriate to the project, review changes and address issues before release."],
    ["How do you apply engineering expertise to our web application?", "We establish technical requirements, review architecture and implementation decisions, and assign project responsibilities based on the agreed scope."],
    ["How do you manage code quality and technical debt?", "We prioritize readable, maintainable code, code review and tests, and track work that needs refactoring or further improvement."],
    ["How do you address technical debt during modernization?", "We assess existing risks, prioritize fixes by business impact, and plan incremental changes to reduce disruption to users."],
  ]},
  {title:"Process & Methodology", tone:"orange", icon:"flask", items:[
    ["How soon can we start our custom web app development project?", "A start date can be agreed after the initial discovery discussion, scope review and confirmation of team availability."],
    ["What is your typical process for agile web app development?", "Discovery, design, incremental development, testing and deployment are organized around milestones and regular feedback."],
    ["What happens if unexpected technical challenges arise?", "We investigate the issue, explain the trade-offs and discuss any changes to scope, timing or architecture before proceeding."],
    ["How is our intellectual property protected during development?", "Ownership, confidentiality and source-code handover arrangements should be defined in the written project agreement."],
  ]},
  {title:"Communication & Management", tone:"purple", icon:"people", items:[
    ["How is communication managed across different time zones?", "We agree communication channels, meeting schedules and progress updates during project planning, taking your team's availability into account."],
    ["How does your team suggest improvements during development?", "We share potential improvements, technical risks and alternative approaches during reviews so you can make informed decisions."],
    ["How are your web app development teams structured?", "The team is planned around the project's needs, with roles for design, development, quality review and coordination as required."],
  ]},
];

export default function WebDevelopmentFaq({faqGroups = groups, intro = "Find quick answers to common questions about our web app development services, process and support."}: {faqGroups?: typeof groups; intro?: string} = {}) {
  return (
    <section className="wfq-section" aria-labelledby="wfq-heading">
      <div className="wrap wce-wrap">
        <header className="wfq-header">
          <div className="wce-heading"><p className="wce-label"><span aria-hidden="true" className="wfq-help">?</span> FAQ</p><h2 id="wfq-heading">Frequently Asked <span>Questions</span></h2><p>{intro}</p></div>
          <img src="/images/faq-bubbles.svg" width="380" height="240" alt="" className="wfq-art"/>
        </header>
        <div className="wfq-groups">
          {faqGroups.map((group,i)=><article className="wfq-group" key={group.title} data-tone={group.tone}>
            <h3><span className="wfq-category-icon"><Icon name={group.icon}/></span>{group.title}</h3>
            <div className="wfq-items">{group.items.map(([question,answer],j)=><details key={question} name={`web-faq-${i}`} open={i===0&&j===0}><summary><span>{question}</span><span className="wfq-plus" aria-hidden="true"/></summary><div className="pyops-faq-answer"><p>{answer}</p></div></details>)}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
