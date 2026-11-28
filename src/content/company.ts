export interface TeamMember { name:string; role:string; bio:string; image:string; profileUrl?:string }
export interface Testimonial { quote:string; name:string; role?:string; approved:boolean }
export const team: TeamMember[] = [];
export const testimonials: Testimonial[] = [];
export const values = [
  ['Strategy before execution','We ask the right questions before choosing the right solution.'],
  ['Creativity with purpose','Every visual choice should help your business communicate clearly.'],
  ['Technology built for growth','Thoughtful foundations make the next step easier.'],
  ['User-first experiences','Real people and their needs guide the work.'],
  ['Transparent collaboration','Clear scope, open feedback, and shared decisions.'],
  ['Scalable solutions','Start with what matters. Build with what comes next in mind.'],
];
export const processSteps = [
  {title:'Discover',short:'Understand before we act.',description:'We get to know your business, audience, ambitions, and challenges. The right questions create a stronger starting point.',deliverables:['Discovery conversation','Audience and business context','Opportunity mapping']},
  {title:'Strategize',short:'Find the clearest way forward.',description:'We turn what we learn into a focused plan: priorities, scope, channels, and a shared definition of success.',deliverables:['Project brief','Roadmap and priorities','Agreed success criteria']},
  {title:'Design & Create',short:'Give the strategy a voice.',description:'We explore, design, and refine the creative direction with you. Purpose and personality come together in a coherent experience.',deliverables:['Creative direction','Design concepts','Collaborative reviews']},
  {title:'Build & Launch',short:'Make every detail count.',description:'We bring the work to life, check the details, and prepare for a considered launch with clear ownership and handover.',deliverables:['Implementation','Quality and accessibility checks','Launch and handover']},
  {title:'Optimize & Grow',short:'Learn. Improve. Move forward.',description:'We review the available evidence, identify the next useful improvements, and plan support around your evolving priorities.',deliverables:['Review and learning','Improvement priorities','Ongoing support plan']},
];
export const processRationale = [
  'A shared understanding keeps the project focused on the problem that actually needs solving.',
  'Clear priorities align the team and make the trade-offs visible before execution begins.',
  'Reviewing tangible ideas early helps us resolve uncertainty while changes are still easy to make.',
  'Careful validation and clear ownership make the transition into everyday use more dependable.',
  'Learning from the available evidence makes the next decision more useful than the last.',
];
