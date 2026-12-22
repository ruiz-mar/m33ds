// Set tacticalEnabled to false to remove the mode switch and disable the tactical view.
const tacticalEnabled = true;
const studio = {
 email:'mario@m33ds.com', name:'Design Studio', label:'Industrial design · Outdoor & defence', title:'Industrial design<br>& development',
 intro:'I’m Mario Ruiz, founder of M33 Design Studio. I develop outerwear, carry gear and industrial products. Through M33 Tactical, I also support defence teams with sewn equipment and field apparel.',
 material:'Form study  /  Layered felt', 
 bio:'I’m an industrial designer and technical product developer based in Ontario. At Magna, I worked alongside operators to resolve fit issues. At Ezobord and Ayrsonics, I led the development of folded felt lighting systems. Today I bring that same attention to fit and fabrication to outdoor gear and apparel, where a change in seam placement can affect both freedom of movement and how a garment goes together.',
 work:[
  ['Field jacket','Outerwear concept','How can a jacket accommodate layers without restricting reach? My design study focuses on sleeve shape, shoulder seams and pocket access when wearing a pack.','The next step is to compare the CLO 3D pattern with a sewn sample and record fit changes in a technical pack.'],
  ['Modular carry pouch','Equipment concept','This compact pouch study considers how to keep small items accessible without adding bulk to a pack. The design centres on the opening, the attachment points and the way the fabric folds at the corners.','A sample build will help assess closure access, seam bulk and the order of assembly.'],
  ['Folded felt lighting','Architectural textiles','At Ezobord and Ayrsonics, I led the development of modular acoustic lighting. A flat sheet of PET felt folded into a shade around an LED assembly and custom mounting brackets.','I modelled the brackets, laid out the felt components for CNC cutting and tested physical folds on the production floor to check how the shade held its shape.']
 ],
 services:[['Industrial design','Sketches, form studies, material selection and 3D CAD for new products.'],['Product development','Prototyping, supplier coordination, design for manufacture and production drawings.'],['Apparel & soft goods','Material and hardware selection, digital pattern development, sample reviews and technical packs for sewn products.'],['Design consulting','We use AI to automate routine tasks and explore design options. Our designers check the results and make every final design decision.']],
 summary:'As founder and lead industrial designer at M33 Design Studio, I draw on experience in automotive manufacturing, architectural products and defence textiles to connect CAD and prototyping with production documentation.',
 tools:'Rhino · SolidWorks · AutoCAD · KeyShot · Blender · Adobe Creative Cloud · CLO 3D'
};
const tactical = {
 email:'tactical@m33ds.com', name:'Tactical',label:'Defence contractor support · Canada',title:'Defence soft goods<br>& apparel',
 intro:'M33 provides design consultancy and product development for defence contractors. We take field apparel and sewn equipment from specification to tested samples and production documentation.',
 material:'Material study  /  Technical shell',
 bio:'I’m Mario Ruiz, an industrial designer and technical product developer based in Ontario. At Tulmar Safety Systems, I worked with engineering, sewing and quality teams on defence textiles. I translated requirements into patterns and bills of materials, coordinated sample builds and documented test results. At M33 Tactical, I help contractors resolve material, fit and assembly questions before production.',
 services:[
 ['Product design & consulting','Translate a brief into design options for garments, bags or sewn assemblies. Review construction, cost and manufacturing constraints before committing to a prototype.','Concept sketches, feasibility review and development plan'],
 ['Material selection','Compare fabrics, coatings, webbing, closures and hardware against intended use, construction methods, availability and cost.','Material comparison, sample requests and proposed bill of materials'],
 ['Sourcing, purchasing & vendors','Identify suppliers, request quotations and compare pricing, minimum quantities and lead times. Coordinate approved purchases, track deliveries and follow up on substitutions.','Supplier shortlist, quote comparison and order tracker'],
 ['Engineering support & CAD','Support your engineering team with AutoCAD drawings, 3D models, digital patterns and assembly details for review.','CAD files, drawing packages and revision records'],
 ['Prototyping & sample development','Develop patterns, coordinate sample builds and review fit, function and assembly with sewing teams. Record changes between iterations.','Prototype, sample review notes and revised patterns'],
 ['Testing & quality support','Plan checks against agreed requirements. Coordinate seam, leak and environmental testing, document results and track issues through retesting.','Test plan, results summary and corrective action log'],
 ['Manufacturing support','Prepare production information and work with operators to resolve assembly problems during the transition from sample to production.','Technical packs, cut layouts and inspection checklists']
 ],
 summary:'As founder and lead industrial designer at M33 Design Studio, I coordinate sourcing, prototype builds and testing with engineering, sewing and quality teams, then translate sample findings into revised drawings, cut layouts and production instructions.',
 tools:'AutoCAD · CLO 3D · Lectra · Rhino · SolidWorks · Technical packs · Bills of materials · Production layouts'
};
const experience=[
 ['Feb – Nov 2026','Product Developer, Defence Projects','Tulmar Safety Systems','Developed sewn products from concept to production. Coordinated suppliers, prototypes, testing and manufacturing documentation.','Translated requirements into patterns, bills of materials and technical documents. Worked with sewing, quality and engineering teams on samples, seam testing and environmental validation.'],
 ['Apr 2024 – Feb 2026','Industrial Designer & Product Developer, Freelance','M33 Design Studio','Advised startups and manufacturers on product design, materials and cost. Created prototypes, CNC files and AI-assisted design workflows.','Explored carry products and outerwear with digital patterns and CLO prototypes. Developed modular equipment concepts in SolidWorks and Rhino.'],
 ['Apr 2023 – Apr 2024','Lead Industrial Designer, New Product Development','Ezobord and Ayrsonics','Led development of modular acoustic and lighting systems using PET felt, LEDs and custom brackets. Prepared CAD models and nested CNC layouts.','Studied drape, folding and tension in PET and wool felt. Developed patterned lighting shades and tested prototypes on the production floor.'],
 ['May 2020 – Apr 2023','CAD Designer, Manufacturing & Fabrication','Magna International','Prepared drawings, layouts and cut files for automotive production. Resolved fit issues with operators and supported traceability and quality processes.'],
 ['2008 – 2020','Earlier roles','Design, instruction and operations','Worked across merchandising, visualization, design software instruction and product development.']
];
const development = {
  title: 'Digital pattern engineering & fit',
  status: '2026–Present',
  studio: 'I use CLO 3D to check how changes to an outerwear pattern affect drape, sleeve movement and fit before cutting a sample.',
  tactical: 'I use CLO 3D to review field jacket patterns for reach, shoulder mobility and ease over insulating layers.',
  courses: [
    ['Pattern development', 'Drafting garment blocks from measurements and adjusting pattern geometry for fit. Nino Via · Skillshare'],
    ['CLO 3D simulation', 'Comparing 2D pattern revisions against tension and ease in the simulated garment. Udemy']
  ],
  planned: 'Advanced patternmaking for production. Selected courses include “Adobe Illustrator: Seam Allowances, Grading & Export” by Sarah Oladiji and “CLO3D to Real Garment: Pattern Printing, Cutting & Sewing” by Masturah Muwanga.'
};
const education=['Bachelor of Industrial Design, Product and Automotive · Humber College · 2016–2020','Industrial Design, Textiles · Sheridan College · 2015–2016','Advanced Diploma in VCA, Graphic Design and Marketing · Sheridan College · 2012–2015','Industrial Engineering studies · University of Waterloo · 2006–2009'];
