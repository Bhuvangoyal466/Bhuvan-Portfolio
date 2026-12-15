export type Capability = {id:string; title:string; description:string; tools:string[]; icon:string};
export const capabilities: Capability[] = [
 {id:'frontend',title:'Frontend engineering',description:'Build responsive, component-based interfaces and organize UI logic around the user experience.',tools:['React','Next.js','JavaScript','TypeScript','HTML / CSS','Tailwind CSS'],icon:'layout'},
 {id:'backend',title:'Backend engineering',description:'Connect interfaces to application logic through reliable APIs, validation and integrations.',tools:['Node.js','Express','FastAPI','Flask','REST APIs'],icon:'server'},
 {id:'ai',title:'AI & intelligence',description:'Integrate language models into application workflows and explore model behavior, evaluation and computer vision.',tools:['LLM integration','Prompt engineering','Machine learning','Computer vision','Object detection'],icon:'spark'},
 {id:'data',title:'Data engineering',description:'Work with application data, relational schemas, CRUD operations and access-control concepts.',tools:['MongoDB','PostgreSQL','Supabase','SQLite','SQL'],icon:'database'},
 {id:'problem',title:'Problem solving',description:'Break problems into smaller steps using algorithmic reasoning and data structures.',tools:['Python','C++','DSA','OOP','Algorithms'],icon:'code'},
 {id:'workflow',title:'Developer workflows',description:'Use version control, collaborative development and cloud learning environments.',tools:['Git','GitHub','Google Cloud','Vercel'],icon:'git'},
];
export type Technology = {name:string; category:string; status:'Practical exposure'|'Conceptual knowledge'|'Currently learning'; context:string};
export const technologies: Technology[] = [
 ...capabilities.flatMap(c=>c.tools.map(name=>({name,category:c.title,status:'Practical exposure' as const,context:c.description}))),
 {name:'Authorization',category:'Backend engineering',status:'Conceptual knowledge',context:'Define access boundaries and enforce permissions on the server.'},
 {name:'Data consistency',category:'Data engineering',status:'Conceptual knowledge',context:'Understand validation, integrity and the effects of concurrent changes.'},
 {name:'CI/CD',category:'Developer workflows',status:'Currently learning',context:'Explore automated verification and repeatable deployment.'},
 {name:'Cloud infrastructure',category:'Developer workflows',status:'Currently learning',context:'Explore cloud resources and operational foundations.'},
 {name:'Scalable software architecture',category:'Backend engineering',status:'Currently learning',context:'Explore scaling strategies and architectural trade-offs.'},
 {name:'DevOps',category:'Developer workflows',status:'Currently learning',context:'Explore repeatable delivery and operational practices.'},
 {name:'System design',category:'Backend engineering',status:'Currently learning',context:'Explore application boundaries, scale and trade-offs.'},
];
export const layers = [
 {title:'User experience',icon:'layout',summary:'Accessible interfaces, clear interaction patterns and meaningful feedback.'},
 {title:'Frontend',icon:'code',summary:'Component composition, client state, input validation and API consumption.'},
 {title:'API layer',icon:'git',summary:'Contracts, request validation, authentication and structured responses.'},
 {title:'Application logic',icon:'server',summary:'Business rules, service boundaries and reliable workflows.'},
 {title:'Data & AI services',icon:'database',summary:'Persistent data, model integration and evaluation of intelligent outputs.'},
 {title:'Infrastructure',icon:'cloud',summary:'Build, deployment, runtime monitoring and operational trade-offs.'},
];
export const mindset = [ {title:'Start with the user.',description:'Prioritize understandable interfaces and meaningful workflows.'},{title:'Think across layers.',description:'Consider how UI, application logic, data and services interact.'},{title:'Build maintainably.',description:'Prefer clear organization, reusable components and incremental improvements.'},{title:'Learn through iteration.',description:'Test assumptions, refine results and stay curious.'} ];
export const learning = [{title:'DevOps',description:'Repeatable delivery, infrastructure and operational fundamentals.'},{title:'Practical system design',description:'Application boundaries, scaling decisions and engineering trade-offs.'},{title:'Cloud infrastructure',description:'Cloud resources, deployment and operations.'},{title:'Scalable software architecture',description:'Scaling strategies and architecture trade-offs.'},{title:'CI/CD',description:'Automated integration, testing and delivery fundamentals.'}];
