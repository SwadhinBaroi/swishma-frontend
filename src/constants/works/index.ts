// Define the type for details array items
type BodyDetail = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

// Define the main plumber content type
type PageContent = {
  key: string;
  title: string;
  desc: string;
  image: string;
  points: string[];
  details: BodyDetail[];
};

export const typesOfWorkers: PageContent[] = [
  {
    key: 'plumber',
    title: 'Do you need a plumber?',
    desc: 'Do you need a plumber for a planned project, repairs, improvements or upgrades? On Mittanbud, skilled plumbers will compete for your assignment!',
    image: '/assets/images/plumber-back.png',
    points: [
      'Post the job completely free of charge',
      'Receive non-binding offers from companies',
      'Choose the offer that suits you best.',
    ],
    details: [
      {
        title: 'What can a plumber do for you?',
        desc: [
          'Plumbers perform a wide range of services, from unblocking clogged pipes to major renovation projects for wet rooms. A plumber can take on small jobs such as pipe replacement and drain maintenance, or extensive jobs such as complete renovations where many different disciplines are involved.',
          'Some plumbing companies also offer 24-hour emergency plumbing services. If you need urgent help from a plumber, contact a plumbing company with 24-hour emergency service for immediate assistance.',
        ],
      },
      {
        title: 'Plumbers at Mittanbud can help you with, among other things:',
        arrayInfoCustom: [
          'Maintenance and rehabilitation of water and sewage pipes',
          'Renewal and replacement of water and sewage pipes',
          'Flushing and repairing clogged pipes',
          'Pipe thawing and insulation to prevent frozen pipes',
          'Pipe welding and repair of cracked water pipes',
          'Renovation and complete renovation of wet rooms',
          'Several also offer plumber on-call services',
        ],
      },
      {
        title: 'When do you need a plumber?',
        desc: [
          'All projects that require work with water, pipes, and drains require you to bring in a plumber to do the job. You can either find a plumber yourself for a specific project, or you can get help from a contractor to hire a plumber as part of a larger project.',
          "You can install a shower faucet yourself if it has a shut-off valve and you have the ability to turn off the water, but we always recommend using a professional. That way, you'll be safe if something happens.",
        ],
        image: '/assets/images/jobs/plumber.png',
      },
      {
        title: 'Renovate bathroom',
        desc: [
          "A bathroom renovation will require plumbing work. Whether it's a complete renovation or a surface renovation, a certified plumber should do the job.",
          'This is because the extent of damage from any errors in a bathroom is much greater than on other projects, for example if a leak occurs. But also because work without certification on water and sewage will not be covered by insurance should damage occur.',
        ],
      },
      {
        title: 'Renovate kitchen',
        desc: [
          'Kitchen renovations often require work on water and sewage, and then you need a plumber.',
          'The scope of the work will often depend on how extensive the changes are to be made, and how it affects the existing layout of water and sewage pipes.',
        ],
      },
      {
        title: 'Total renovation',
        desc: [
          'When renovating a kitchen, bathroom or entire home, you will need a plumber. A complete renovation where work is carried out on water pipes and piping systems requires the expertise of a certified plumber.',
        ],
        quote:
          'A complete renovation involves in-depth rehabilitation and change of what lies beneath visible surfaces, and it is important to use skilled craftsmen to obtain a quality-assured result.',
      },
      {
        title: 'New construction',
        desc: [
          'New construction intended for permanent residence will often require work on rooms that have water and sewage systems. This could be a house, apartment, extension, outbuilding or rental unit.',
          'When installing piping systems in a new building with rooms such as a kitchen, bathroom and laundry room, you should always use a qualified plumber.',
        ],
      },
      {
        title: 'What affects the cost of plumbing?',
        desc: [
          'Projects involving plumbers are often more expensive than other home improvement projects, and the biggest expenses are related to the type of projects they work on. Common price drivers for projects performed by plumbers are:',
        ],
        arrayInfo: [
          'Whether the job requires special tools/equipment',
          'Procurement of materials and equipment for water and sewage',
          'If the job requires laying membrane',
          'Piping for new buildings, extensions and superstructures and laying of new pipes',
          'Whether heating cables should be taken into account',
          'Tiling or other surface treatments',
          'Procurement and installation of bathroom or kitchen fixtures',
          'Relocation, rehabilitation or change of water and sewage pipes',
        ],
      },
      {
        title:
          'Why is the hourly rate for plumbers higher than other tradesmen?',
        desc: [
          'The hourly rate for a plumber will often be slightly higher than for other types of tradesmen. This is because plumbers must have additional insurance in case something goes wrong.',
          'Repairing a leak is not necessarily something a plumber earns a lot from, but if the repair does not hold and the damage occurs first - then this will be a far greater cost than what they earned on the job. To ensure that plumbers can cover such cases without having to put a mortgage on their own home, plumbers therefore have additional insurance that must be covered through the jobs they perform.',
        ],
      },
    ],
  },
  {
    key: 'electrician',
    title: 'Do you need an electrician?',
    desc: 'Do you need an electrician to lay new wires, install sockets, spotlights or perform other work on the electrical system? If you post the assignment on Mittanbud, several electricians will compete to get the job done!',
    image: '/assets/images/electrician-back.png',
    points: [
      'Post the job completely free of charge',
      'Receive non-binding offers from companies',
      'Choose the offer that suits you best.',
    ],
    details: [
      {
        title: 'What can an electrician help with?',
        desc: [
          'The short answer is: if it is based on electricity, then an electrician can help. From pulling wires and installing sockets to installing spotlights. In addition, electricians can check and repair the entire electrical system including working with fuse boxes and connecting homes to the power grid.',
          'In other words, an electrician can help with everything from small jobs like changing a thermostat to setting up the entire electrical system for complete renovations.',
          'Some electrical companies offer an emergency hotline for urgent assignments. If you need an electrician on very short notice, you should find an electrical company with an emergency hotline for immediate assistance.',
        ],
      },
      {
        title: 'Electricians at Mittanbud help you with:',
        arrayInfoCustom: [
          'Install new or replace fuse box',
          'Install, check or replace electrical systems',
          'Installing an electric car charger',
          'Installing or moving electrical outlets',
          'Installing underfloor heating',
          'Installing spotlights and other lighting',
          'Various service assignments',
        ],
      },
      {
        title: 'What affects the cost of electrical work?',
        desc: [
          'The price for an electrician depends on the size of the project, how long it takes to complete the work, and what equipment is needed. If the electrician also has to order components or fixtures to be installed, this will also increase the total price.',
        ],
      },
      {
        title: 'Common price drivers for electrician services are:',
        arrayInfoCustom: [
          'Size and scope of the work to be performed',
          'Number of contact points to be installed',
          'Equipment and materials',
          'Accessibility to the electrical system',
          'Any preparations before the mission',
        ],
      },
      {
        title: 'When do you need an electrician?',
        desc: [
          'You are allowed to do minor electrical work yourself, such as replacing socket covers and connecting freestanding or fixed lamps with sockets.',
          'But if you are going to connect sugar cubes, run wires or more, you should use an electrician. If you choose to do such work yourself, you risk that insurance companies will not be able to help you if something goes wrong.',
        ],
        image: '/assets/images/jobs/electrician.png',
      },
      {
        title: '- Renovate kitchen',
        desc: [
          'If you are need an electrician when installing new lights, sockets and electrical items. Large electrical appliances such as ovens and the like should have their own circuit in the fuse box, and this should be carried out by an electrician.',
          'In older homes, it is common for the electrical system to not be adapted to new kitchen solutions, and you must be prepared to have extensive electrical work carried out if you are going to renovate.',
        ],
      },
      {
        title: '- Renovate bathroom',
        desc: [
          'If you are need an electrician when you are going to install heating cables, install new lighting, sockets and thermostats.',
          'Water and electricity are a bad combination, and there are strict rules for how a wet room should be built. By doing electrical work yourself, you risk shock, short circuits and breaks in the heating cables',
        ],
      },
      {
        title: '- Replace or install a new fuse box',
        desc: [
          'The fuse box ensures that it is safe to use electrical installations and appliances in your home, without risking overvoltage or shock.',
          'All new homes should have at least one fuse box to safely distribute electricity throughout the home. Some people also choose to have a separate fuse box in the garage, so they can safely use electric car chargers and power tools without having to pull cables from the home.',
          'If you live in an older home with an old fuse box, it may be a good idea to modernize the fuse box, especially if the fuse box has screw-type fuses and lacks a ground fault circuit interrupter. These are not adapted to todays use of electricity.',
          'The average price for a new fuse box is 18,000 kroner, but can vary from 10,000 to 25,000 kroner based on how much electricity you use and how big a fuse box you need. If you are replacing the fuse box, the price will be affected by how much of the fuse box is being replaced, the number of circuits and whether you are installing new circuits in the fuse box.',
        ],
      },
      {
        title: '- Check and control of electrical systems',
        desc: [
          'There are two different tasks for the electrician, and require different skills. Electrical checks are the most common for homes, and are intended to detect errors and deficiencies in the electrical system. During an electrical check, the electrician carries out a general check of the electrical system and reviews the fuse box, sockets, switches and cables. The electrician will also take random samples of various electrical connections.',

          'An electrical inspection is a more comprehensive job, and should be performed by a certified electrical inspector. During an electrical inspection, the electrician will thoroughly check the fuse box, electricity meter, ground fault circuit interrupter and surge protector, in addition to electrical items in the home such as sockets and appliances.',
        ],
      },
      {
        title: '- Installing electric car chargers',
        desc: [
          'You can buy a charging station for your electric car yourself, be taken care of by an electrician. This is because the electric car charger should be installed on a separate fuse circuit with a ground fault circuit interrupter B, to be safe in use.',

          'An electric car should not be charged through a regular socket. If you regularly charge your car at the cabin, you should consider installing an electric car charger there as well.',
        ],
      },
    ],
  },
  {
    key: 'painter',
    title: 'Do you need a painter?',
    desc: 'Are you planning to renovate and need a painter? By using professional painters you will get great and long-lasting results. If you post the job on Mittanbud, you will be connected with skilled painters in your area!',
    image: '/assets/images/painter-back.png',
    points: [
      'Post the job completely free of charge',
      'Receive non-binding offers from companies',
      'Choose the offer that suits you best.',
    ],
    details: [
      {
        title: 'Common price drivers for work done by a painter',
        desc: [
          'The total cost of hiring a painter will depend on several things. The most important factor affecting the price is the number of hours it takes to get the job done satisfactorily.',
        ],
        arrayInfo: [
          'Number of square meters to be surface treated',
          'Number of layers of treatment',
          'Preparation before painting (removing paint, wallpaper or glue, cleaning and priming - possibly also taping windows, preventing spills or stains on other surfaces)',
          'Purchasing and selection of materials (quantity and quality)',
          'Use of scaffolding (rental, assembly and disassembly)',
          'Special equipment (rental or wear)',
          'What type of painting services you need (for example, spray painting requires special equipment and more coverage of areas not to be treated)',
        ],
      },
      {
        title: 'What painting services can you get help with via Swish.ma?',
        desc: [
          'When you are painting something, it is always worth using a professional painting company. They have the right equipment, experience and expertise to give the best end result. You will also get the job done more efficiently, and a result that will last a long time.',
        ],
      },
      {
        title:
          'Here are some examples of common painting services people need help with:',
        arrayInfoCustom: [
          'Painting houses',
          'Painting tiles',
          'Facade paint',
          'Painting the ceiling',
          'Painting floors',
          'Painting of interior walls',
          'Painting outdoors',
          'Painting plaster and painting walls',
          'Painting indoors',
          'Painting stairs',
          'Chalk paint',
        ],
      },
      {
        title: 'When do you need a painter?',
        desc: [
          'There is no requirement that an experienced painter is needed to paint or surface-treat walls, either indoors or outdoors. However, there are some treatments that you should still leave to professionals. Painting and other surface treatments of surfaces exposed to the elements is one example where the wrong choice of surface treatment or poor quality of workmanship can be an expensive affair.',
          'The end result will often be better if you bring in experts, especially if you do not have much experience yourself. A professional painter also has in-depth knowledge of different substrates such as wood, concrete, plaster, brick and metal, and how they work with different treatments. They are also particularly skilled at surface restoration work.',
          'Painters are also usually far more efficient at getting the job done, especially when the end result is to be nice. For example, getting wallpaper joints (especially with patterns) to overlap as neatly as possible - as well as getting good corners and edges.',
          'In addition, they also have experience with painting techniques that make them effective without being overly demanding, as well as, of course, good equipment to be able to work as efficiently as possible.',
        ],
      },
      {
        title: 'Various home painting services',
        desc: [
          'Sometimes you need a painter for smaller projects that are more concrete and specific. For example, painting a specific room or giving a different surface treatment surface. Other times, painters are part of a larger renovation project with other tradespeople.',
          'Professional painters have a good understanding of what goes into a painting project, from start to finish. This includes things like preparation, the right tools, and techniques that will produce a lasting result.',
          'If the painting job requires a lot of groundwork and preparation, it can quickly become a bigger job. For example, if the wall has damage, old wallpaper that needs to be removed, or if it does not have the necessary primer, a professional painter will carry out the necessary preparations before the wall is painted.',
        ],
      },
      {
        title: 'Paint the exterior',
        desc: [
          'An outdoor painting job will be largely governed by weather and season, both in terms of when you should do it and what preparations are needed.',
          'It is therefore important to talk to a painter well in advance of an outdoor project, so that time can be set aside to paint while it is as dry as possible and not too wet outside. A professional painter will also know what type of paint is most appropriate to use for your particular home.',
        ],
        image: '/assets/images/painter.png',
      },
      {
        title: 'Paint the interior',
        desc: [
          'Painting the interior can mean many different things. Common indoor projects include:',
        ],
      },
      {
        title: '- Paint floors',
        desc: [
          'Floors are exposed to more wear and tear than many other things in the home. When painting floors, you need materials and paints that can withstand this stress.',
          'Talk to a professional to help you choose paint that is suitable for floors and that matches the type of floor. This will prevent the paint from peeling and wearing away again.',
        ],
      },
      {
        title: '- Paint frames and moldings',
        desc: [
          'Painting frames and moldings is usually part of other home improvement projects, unless you opt for a frameless finish. Frames and moldings sometimes require extra durable paint to prevent scuff marks. Keep in mind that if you have stucco that needs painting, it requires extra technical knowledge to preserve the details.',
        ],
      },
      {
        title: '- Paint stairs',
        desc: [
          'A staircase is exposed to a lot of wear and tear, in addition to having many angles, nooks and crannies. When painting your staircase, you should therefore use a professional painter who has a good eye for detail and knows what it takes to get a nice and lasting result.',
        ],
      },
      {
        title: '- Paint walls',
        desc: [
          'Walls are often the easiest to paint, but even here there is a lot to think about before you get started. Remember that all surfaces require proper priming first, and that the choice of paint has a lot to do with it. Different rooms will require different types of wall paint, and color choice is crucial in combination with natural light and the size of the room.',
          'A professional painter will help you with color choices and other details that are difficult to implement on your own. For example, if you want edges along the wall and ceiling that resemble moldings, or details with different transitions and differences between colors.',
        ],
      },
      {
        title: '- Paint kitchen',
        desc: [
          'You do not have to replace all the fronts if you want to renovate your kitchen. Paint can often be enough to change the look and style. For example, spray painting kitchen fronts is popular because it gives a smooth and even finish. Remember to ask the painters you are considering if they have the right equipment for this type of job.',
          'The kitchen also has different needs when it comes to paint than other living spaces. Due to, for example, grease and steam, surfaces in the kitchen will become stained or worn more quickly. Therefore, the paint for the kitchen must be adapted to such wear and tear.',
        ],
      },
      {
        title: '- Paint tiles',
        desc: [
          'Tiles can be expensive to replace. If your bathroom only needs a little refresh, you can go for painting the tiles instead of replacing them.',
          'If you want to replace the tiles, you should contact. Also remember that in many cases you will need to involve a plumber when renovating your bathroom, especially if the bathroom renovation is more than just a surface treatment. If you want to replace or repair tiles in your bathroom, you should therefore bring in so that you are sure that you do not suffer unforeseen damage that could lead to leaks or rot.',
        ],
        quote:
          'Remember that tiles are subject to wear and tear through frequent use and moisture, so good knowledge of paint type and sealing is needed for the best results when painting tiles.',
      },
      {
        title: '- Removal of paint, wallpaper or plaster',
        desc: [
          'If you are going to remove paint, wallpaper or stucco, it may be a good idea to contact a craftsman.',
          'Be aware that older types of paint may contain lead and other chemicals that can be harmful to both you and the environment. Therefore, good procedures are required for both the removal of paint and adhesive residues, and if the waste is environmentally harmful, it must be delivered to an approved landfill. Remember to wear a mask if you are going to do this yourself!',
        ],
      },
    ],
  },
  {
    key: 'locksmith',
    title: 'Do you need Locksmith?',
    desc: `Our locksmith services provide fast, reliable solutions for lockouts, key replacements, and security upgrades. Whether it’s for your home, office, or car, we ensure your property stays secure with expert craftsmanship and prompt service.`,
    image: '/assets/images/plumber-back.png',
    points: [
      'Post the job completely free of charge',
      'Receive non-binding offers from companies',
      'Choose the offer that suits you best.',
    ],
    details: [
      {
        title: 'Expert Solutions for Your Security Needs',
        desc: [
          `Locksmith services provide essential expertise in securing homes, businesses, and other properties by installing, maintaining, and repairing locking systems. Whether it's for new installations, emergency lockouts, or enhancing security, a locksmith ensures the safety and security of valuable assets, offering professional solutions tailored to individual requirements.`,
          ' A locksmith begins with a consultation to understand the specific security needs of the property. This could include installing new locks, upgrading existing systems, or adding additional security measures such as deadbolts, smart locks, or high-security locks. The locksmith evaluates the property to determine the best solutions based on its layout and security vulnerabilities. The locksmith may suggest the most suitable locking mechanisms, including deadbolts, keyless entry systems, and advanced security features like biometric or electronic locks.',
        ],
      },
      {
        title: 'Lock Installation & Replacement',
        desc: [
          `Locksmiths can install or upgrade to smart locking systems that provide greater control and flexibility, such as remote access, timed access, or biometric identification. For businesses or multi-unit properties, locksmiths can install master key systems that allow different levels of access to various areas. These systems provide enhanced security by controlling who can access specific rooms or areas.`,
          'Locksmiths offer regular maintenance services to ensure that locks and security systems are functioning correctly. This includes lubricating locks, tightening screws, adjusting deadbolts, and inspecting lock mechanisms for wear and tear. If a lock becomes faulty or shows signs of damage, locksmiths can repair the lock mechanism to restore its functionality, ensuring that the door or security system remains secure.',
        ],
      },
      {
        title: 'New Lock Installation',
        desc: [
          `Whether it’s for doors, windows, cabinets, or safes, the locksmith ensures the installation of secure, high-quality locking systems. Options include traditional keyed locks, digital locks, keyless entry systems, and high-security locks.`,
        ],
      },
      {
        title: 'Rekeying Locks',
        desc: [
          `If the security of a property has been compromised (for example, if keys have been lost or stolen), the locksmith can rekey existing locks, changing the internal mechanism so that previous keys no longer work.`,
        ],
      },
      {
        title: 'Lock Replacement',
        desc: [
          `When locks are worn out, outdated, or broken, a locksmith replaces them with new, more secure models that meet modern safety standards.`,
          'One of the most common locksmith services is assisting with lockouts. If a person is locked out of their home, office, or vehicle, the locksmith uses professional tools and techniques to safely gain access to the property without causing damage to the lock or door. In cases where a key breaks inside the lock, the locksmith can extract the broken key and replace it. Specialized tools ensure that the lock is not damaged during this process. ',
        ],
      },
      {
        title: 'Tools & Instruments Used by Locksmiths',
        arrayInfoCustom: [
          'Lock Picks & Tension Wrenches',
          'Key Cutters',
          'Drills & Extractors',
          'Key Programming Tools',
          'Lock Lubricants & Cleaning Solutions',
          'Digital Tools',
          'Protective Gloves & Eye Protection',
        ],
      },
    ],
  },
  {
    key: 'masonry-concrete-work',
    title: 'Do you need Masonry & Concrete Work?',
    desc: `Our masonry and concrete experts specialize in building durable walls, floors, pathways, and structures. From decorative stonework to heavy-duty foundations, we provide craftsmanship that ensures strength and aesthetics.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Custom stone & brickwork',
      'Durable concrete solutions',
      'Enhance both structure & style',
    ],
    details: [
      {
        title: 'Bricklaying & Stone Masonry',
        desc: [
          `Skilled masons build walls, facades, fireplaces, and decorative structures using high-quality stone and bricks.`,
        ],
      },
      {
        title: 'Concrete Flooring & Foundations',
        desc: [
          `Experts lay reinforced concrete for strong foundations, driveways, and flooring solutions.`,
          `They ensure structural safety for both residential and commercial projects.`,
        ],
      },
      {
        title: 'Restoration & Repairs',
        desc: [
          `Masonry professionals restore old or damaged stonework and strengthen existing structures.`,
        ],
      },
      {
        title: 'Tools & Equipment Used by Masons',
        arrayInfoCustom: [
          'Trowels & Jointers',
          'Concrete Mixers',
          'Levels & Measuring Tools',
          'Chisels & Hammers',
          'Cutting Tools',
          'Protective Helmets & Gloves',
        ],
      },
    ],
  },
  {
    key: 'floor-laying',
    title: 'Do you need Floor Laying Services?',
    desc: `Our experts install high-quality flooring, from hardwood and laminate to tiles and carpets. Professional floor laying enhances the beauty and durability of your home or office.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Wide range of flooring options',
      'Precision installation',
      'Durable & stylish finishes',
    ],
    details: [
      {
        title: 'Hardwood & Laminate Flooring',
        desc: [
          `Floor specialists install natural hardwood and laminate floors, ensuring a polished look and long-lasting performance.`,
        ],
      },
      {
        title: 'Tile & Stone Flooring',
        desc: [
          `Experts lay ceramic, porcelain, and stone tiles with accuracy and proper alignment.`,
        ],
      },
      {
        title: 'Carpet & Vinyl Installation',
        desc: [
          `Carpet and vinyl flooring solutions provide comfort and affordability.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Flooring',
        arrayInfoCustom: [
          'Tile Cutters & Grinders',
          'Floor Sanders',
          'Measuring Tapes & Levels',
          'Adhesives & Spacers',
          'Protective Gloves & Knee Pads',
        ],
      },
    ],
  },

  {
    key: 'garden-landscaping',
    title: 'Do you need Garden & Landscaping Services?',
    desc: `Our landscaping experts design and maintain beautiful gardens, lawns, and outdoor spaces. From lawn care to full landscape makeovers, we bring nature closer to you.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Creative landscape design',
      'Seasonal maintenance services',
      'Eco-friendly solutions',
    ],
    details: [
      {
        title: 'Garden Design & Installation',
        desc: [
          `Landscapers design beautiful outdoor spaces with plants, stone pathways, and water features.`,
        ],
      },
      {
        title: 'Lawn Care & Maintenance',
        desc: [
          `Services include mowing, fertilizing, aeration, and irrigation system installation.`,
        ],
      },
      {
        title: 'Outdoor Structures',
        desc: [
          `Experts build pergolas, fences, patios, and garden furniture for aesthetic outdoor living.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Landscaping',
        arrayInfoCustom: [
          'Lawnmowers & Trimmers',
          'Shovels & Rakes',
          'Pruners & Shears',
          'Wheelbarrows',
          'Watering Systems',
          'Protective Gloves & Hats',
        ],
      },
    ],
  },
  {
    key: 'handyman',
    title: 'Do you need a Handyman?',
    desc: `Our handyman services cover minor repairs, installations, and maintenance tasks around your home or office. From assembling furniture to fixing small electrical issues, we provide quick and affordable solutions.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Wide range of small tasks covered',
      'Quick & affordable solutions',
      'Reliable, skilled professionals',
    ],
    details: [
      {
        title: 'General Repairs',
        desc: [
          `Handymen handle small repairs including door fixes, wall patching, and fixture replacements.`,
        ],
      },
      {
        title: 'Furniture Assembly & Installation',
        desc: [
          `From setting up new furniture to hanging shelves, handymen ensure safe and sturdy installations.`,
        ],
      },
      {
        title: 'Minor Electrical & Plumbing Work',
        desc: [
          `Trained handymen can replace light fixtures, install faucets, and handle minor fixes.`,
        ],
      },
      {
        title: 'Tools & Equipment Used by Handymen',
        arrayInfoCustom: [
          'Screwdrivers & Hammers',
          'Drills & Wrenches',
          'Measuring Tools',
          'Stud Finders',
          'Protective Gloves & Safety Glasses',
        ],
      },
    ],
  },

  {
    key: 'renovating-bathrooms',
    title: 'Do you need Bathroom Renovation?',
    desc: `Our bathroom renovation experts transform outdated bathrooms into modern, functional, and stylish spaces. From plumbing and tiling to lighting and fixtures, we handle complete remodels with precision.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Upgrade to modern bathrooms',
      'Functional layouts with stylish finishes',
      'Durable and water-resistant materials',
    ],
    details: [
      {
        title: 'Full Bathroom Remodeling',
        desc: [
          `Professionals redesign bathrooms with new layouts, plumbing, lighting, and tiling.`,
        ],
      },
      {
        title: 'Fixture & Fitting Installation',
        desc: [
          `Experts install sinks, showers, bathtubs, and smart bathroom fixtures.`,
        ],
      },
      {
        title: 'Waterproofing & Tiling',
        desc: [
          `Proper waterproofing ensures long-lasting, damage-free bathrooms.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Bathroom Renovation',
        arrayInfoCustom: [
          'Tile Cutters',
          'Grouting Tools',
          'Power Drills',
          'Plumbing Wrenches',
          'Laser Levels',
          'Protective Gear',
        ],
      },
    ],
  },
  {
    key: 'windows-doors',
    title: 'Do you need Windows & Doors Services?',
    desc: `Our specialists install, repair, and replace windows and doors, enhancing security, insulation, and style for your property.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Energy-efficient installations',
      'Custom designs available',
      'Secure and stylish solutions',
    ],
    details: [
      {
        title: 'Window Installation & Replacement',
        desc: [
          `Professionals install energy-efficient windows with proper insulation.`,
        ],
      },
      {
        title: 'Door Installation & Security Upgrades',
        desc: [
          `Experts fit secure entry doors, sliding doors, and custom interior designs.`,
        ],
      },
      {
        title: 'Repairs & Maintenance',
        desc: [
          `Repairing hinges, locks, glass panels, and ensuring proper sealing.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Windows & Doors',
        arrayInfoCustom: [
          'Measuring Tools',
          'Glass Cutters',
          'Screwdrivers & Drills',
          'Sealants & Foam',
          'Protective Glasses & Gloves',
        ],
      },
    ],
  },
  {
    key: 'solar-heater-ac-installation',
    title: 'Do you need Solar Heater & AC Installation?',
    desc: `Our HVAC professionals specialize in installing energy-efficient solar heaters and air conditioning systems, ensuring comfort while reducing energy costs.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Eco-friendly and cost-saving systems',
      'Professional installation with warranties',
      'Smart temperature control options',
    ],
    details: [
      {
        title: 'Solar Water Heater Installation',
        desc: [
          `Experts install solar heating systems for residential and commercial properties, reducing electricity costs.`,
        ],
      },
      {
        title: 'AC Installation & Maintenance',
        desc: [
          `Professionals set up new air conditioning units and provide maintenance services.`,
        ],
      },
      {
        title: 'Energy Efficiency Solutions',
        desc: [
          `Integration of smart thermostats and energy-efficient units for long-term savings.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in HVAC',
        arrayInfoCustom: [
          'Vacuum Pumps',
          'Refrigerant Gauges',
          'Pipe Cutters & Benders',
          'Electrical Testing Devices',
          'Protective Gloves & Masks',
        ],
      },
    ],
  },
  {
    key: 'full-renovation-buildout',
    title: 'Do you need Full Renovation & Buildout?',
    desc: `Our renovation teams provide end-to-end construction and remodeling services, transforming properties into modern, functional, and beautiful spaces.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Complete design & build services',
      'Custom solutions tailored to needs',
      'Experienced and certified professionals',
    ],
    details: [
      {
        title: 'Interior Renovations',
        desc: [
          `Full remodels for living rooms, kitchens, bedrooms, and bathrooms.`,
        ],
      },
      {
        title: 'Structural & Exterior Work',
        desc: [`Building extensions, roof replacements, and facade upgrades.`],
      },
      {
        title: 'Commercial Buildouts',
        desc: [
          `Professionals handle office, retail, and hospitality buildouts, ensuring compliance and style.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Renovations',
        arrayInfoCustom: [
          'Power Tools',
          'Measuring & Leveling Devices',
          'Ladders & Scaffolding',
          'Protective Gear',
          'Heavy Machinery for Demolition',
        ],
      },
    ],
  },
];

export const servicesContent = [
  {
    key: 'masonry-concrete-work',
    title: 'Do you need Masonry & Concrete Work?',
    desc: `Our masonry and concrete experts specialize in building durable walls, floors, pathways, and structures. From decorative stonework to heavy-duty foundations, we provide craftsmanship that ensures strength and aesthetics.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Custom stone & brickwork',
      'Durable concrete solutions',
      'Enhance both structure & style',
    ],
    details: [
      {
        title: 'Bricklaying & Stone Masonry',
        desc: [
          `Skilled masons build walls, facades, fireplaces, and decorative structures using high-quality stone and bricks.`,
        ],
      },
      {
        title: 'Concrete Flooring & Foundations',
        desc: [
          `Experts lay reinforced concrete for strong foundations, driveways, and flooring solutions.`,
          `They ensure structural safety for both residential and commercial projects.`,
        ],
      },
      {
        title: 'Restoration & Repairs',
        desc: [
          `Masonry professionals restore old or damaged stonework and strengthen existing structures.`,
        ],
      },
      {
        title: 'Tools & Equipment Used by Masons',
        arrayInfoCustom: [
          'Trowels & Jointers',
          'Concrete Mixers',
          'Levels & Measuring Tools',
          'Chisels & Hammers',
          'Cutting Tools',
          'Protective Helmets & Gloves',
        ],
      },
    ],
  },
  {
    key: 'floor-laying',
    title: 'Do you need Floor Laying Services?',
    desc: `Our experts install high-quality flooring, from hardwood and laminate to tiles and carpets. Professional floor laying enhances the beauty and durability of your home or office.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Wide range of flooring options',
      'Precision installation',
      'Durable & stylish finishes',
    ],
    details: [
      {
        title: 'Hardwood & Laminate Flooring',
        desc: [
          `Floor specialists install natural hardwood and laminate floors, ensuring a polished look and long-lasting performance.`,
        ],
      },
      {
        title: 'Tile & Stone Flooring',
        desc: [
          `Experts lay ceramic, porcelain, and stone tiles with accuracy and proper alignment.`,
        ],
      },
      {
        title: 'Carpet & Vinyl Installation',
        desc: [
          `Carpet and vinyl flooring solutions provide comfort and affordability.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Flooring',
        arrayInfoCustom: [
          'Tile Cutters & Grinders',
          'Floor Sanders',
          'Measuring Tapes & Levels',
          'Adhesives & Spacers',
          'Protective Gloves & Knee Pads',
        ],
      },
    ],
  },

  {
    key: 'garden-landscaping',
    title: 'Do you need Garden & Landscaping Services?',
    desc: `Our landscaping experts design and maintain beautiful gardens, lawns, and outdoor spaces. From lawn care to full landscape makeovers, we bring nature closer to you.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Creative landscape design',
      'Seasonal maintenance services',
      'Eco-friendly solutions',
    ],
    details: [
      {
        title: 'Garden Design & Installation',
        desc: [
          `Landscapers design beautiful outdoor spaces with plants, stone pathways, and water features.`,
        ],
      },
      {
        title: 'Lawn Care & Maintenance',
        desc: [
          `Services include mowing, fertilizing, aeration, and irrigation system installation.`,
        ],
      },
      {
        title: 'Outdoor Structures',
        desc: [
          `Experts build pergolas, fences, patios, and garden furniture for aesthetic outdoor living.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Landscaping',
        arrayInfoCustom: [
          'Lawnmowers & Trimmers',
          'Shovels & Rakes',
          'Pruners & Shears',
          'Wheelbarrows',
          'Watering Systems',
          'Protective Gloves & Hats',
        ],
      },
    ],
  },
  {
    key: 'handyman',
    title: 'Do you need a Handyman?',
    desc: `Our handyman services cover minor repairs, installations, and maintenance tasks around your home or office. From assembling furniture to fixing small electrical issues, we provide quick and affordable solutions.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Wide range of small tasks covered',
      'Quick & affordable solutions',
      'Reliable, skilled professionals',
    ],
    details: [
      {
        title: 'General Repairs',
        desc: [
          `Handymen handle small repairs including door fixes, wall patching, and fixture replacements.`,
        ],
      },
      {
        title: 'Furniture Assembly & Installation',
        desc: [
          `From setting up new furniture to hanging shelves, handymen ensure safe and sturdy installations.`,
        ],
      },
      {
        title: 'Minor Electrical & Plumbing Work',
        desc: [
          `Trained handymen can replace light fixtures, install faucets, and handle minor fixes.`,
        ],
      },
      {
        title: 'Tools & Equipment Used by Handymen',
        arrayInfoCustom: [
          'Screwdrivers & Hammers',
          'Drills & Wrenches',
          'Measuring Tools',
          'Stud Finders',
          'Protective Gloves & Safety Glasses',
        ],
      },
    ],
  },

  {
    key: 'renovating-bathrooms',
    title: 'Do you need Bathroom Renovation?',
    desc: `Our bathroom renovation experts transform outdated bathrooms into modern, functional, and stylish spaces. From plumbing and tiling to lighting and fixtures, we handle complete remodels with precision.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Upgrade to modern bathrooms',
      'Functional layouts with stylish finishes',
      'Durable and water-resistant materials',
    ],
    details: [
      {
        title: 'Full Bathroom Remodeling',
        desc: [
          `Professionals redesign bathrooms with new layouts, plumbing, lighting, and tiling.`,
        ],
      },
      {
        title: 'Fixture & Fitting Installation',
        desc: [
          `Experts install sinks, showers, bathtubs, and smart bathroom fixtures.`,
        ],
      },
      {
        title: 'Waterproofing & Tiling',
        desc: [
          `Proper waterproofing ensures long-lasting, damage-free bathrooms.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Bathroom Renovation',
        arrayInfoCustom: [
          'Tile Cutters',
          'Grouting Tools',
          'Power Drills',
          'Plumbing Wrenches',
          'Laser Levels',
          'Protective Gear',
        ],
      },
    ],
  },
  {
    key: 'windows-doors',
    title: 'Do you need Windows & Doors Services?',
    desc: `Our specialists install, repair, and replace windows and doors, enhancing security, insulation, and style for your property.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Energy-efficient installations',
      'Custom designs available',
      'Secure and stylish solutions',
    ],
    details: [
      {
        title: 'Window Installation & Replacement',
        desc: [
          `Professionals install energy-efficient windows with proper insulation.`,
        ],
      },
      {
        title: 'Door Installation & Security Upgrades',
        desc: [
          `Experts fit secure entry doors, sliding doors, and custom interior designs.`,
        ],
      },
      {
        title: 'Repairs & Maintenance',
        desc: [
          `Repairing hinges, locks, glass panels, and ensuring proper sealing.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Windows & Doors',
        arrayInfoCustom: [
          'Measuring Tools',
          'Glass Cutters',
          'Screwdrivers & Drills',
          'Sealants & Foam',
          'Protective Glasses & Gloves',
        ],
      },
    ],
  },
  {
    key: 'solar-heater-ac-installation',
    title: 'Do you need Solar Heater & AC Installation?',
    desc: `Our HVAC professionals specialize in installing energy-efficient solar heaters and air conditioning systems, ensuring comfort while reducing energy costs.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Eco-friendly and cost-saving systems',
      'Professional installation with warranties',
      'Smart temperature control options',
    ],
    details: [
      {
        title: 'Solar Water Heater Installation',
        desc: [
          `Experts install solar heating systems for residential and commercial properties, reducing electricity costs.`,
        ],
      },
      {
        title: 'AC Installation & Maintenance',
        desc: [
          `Professionals set up new air conditioning units and provide maintenance services.`,
        ],
      },
      {
        title: 'Energy Efficiency Solutions',
        desc: [
          `Integration of smart thermostats and energy-efficient units for long-term savings.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in HVAC',
        arrayInfoCustom: [
          'Vacuum Pumps',
          'Refrigerant Gauges',
          'Pipe Cutters & Benders',
          'Electrical Testing Devices',
          'Protective Gloves & Masks',
        ],
      },
    ],
  },
  {
    key: 'full-renovation-buildout',
    title: 'Do you need Full Renovation & Buildout?',
    desc: `Our renovation teams provide end-to-end construction and remodeling services, transforming properties into modern, functional, and beautiful spaces.`,
    image: '/assets/images/tradesBg.png',
    points: [
      'Complete design & build services',
      'Custom solutions tailored to needs',
      'Experienced and certified professionals',
    ],
    details: [
      {
        title: 'Interior Renovations',
        desc: [
          `Full remodels for living rooms, kitchens, bedrooms, and bathrooms.`,
        ],
      },
      {
        title: 'Structural & Exterior Work',
        desc: [`Building extensions, roof replacements, and facade upgrades.`],
      },
      {
        title: 'Commercial Buildouts',
        desc: [
          `Professionals handle office, retail, and hospitality buildouts, ensuring compliance and style.`,
        ],
      },
      {
        title: 'Tools & Equipment Used in Renovations',
        arrayInfoCustom: [
          'Power Tools',
          'Measuring & Leveling Devices',
          'Ladders & Scaffolding',
          'Protective Gear',
          'Heavy Machinery for Demolition',
        ],
      },
    ],
  },
];
