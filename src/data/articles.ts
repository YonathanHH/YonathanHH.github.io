export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  image: string;
}

export const articles: Article[] = [
  {
    id: "art-001",
    title: "Microgrids Implementation in rural sub-saharan village",
    summary: "What my Energy Economics project taught me about microgrids in rural sub-saharan village",
    date: "April 9, 2026",
    readTime: "5 min read",
    image: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*IyoqyYW4tb4cJB_N6ppwLg.png",
    content: `
One of the projects I still think about from my master’s degree at Reykjavik University came from an Energy Economics course taught by Dr. Michael Moore. Officially, we were a group of four. In practice, though, most of the work was carried by two of us.

I handled the section on the broader case for rural electrification and microgrid deployment, while my teammate went much deeper into the financial and economic modelling side. That division made sense. He had previously worked as a researcher at S&P, so he brought a level of structure and realism to the numbers that really strengthened the project.

What made the assignment memorable was the topic itself. We were looking at microgrid applications for rural villages in Sub-Saharan Africa, in the kind of setting I strongly remember through a Ghanaian village lens, where grid extension is difficult, expensive, and often too slow to meet local needs. Even though I no longer have the full report, the surviving drafts still show the core of what we were trying to understand: how rural electrification could be approached in a way that was not only technically possible, but economically and socially durable.

At the time, I was focused on the fundamentals. What is a microgrid, and why does it matter in places like rural Sub-Saharan Africa? In our project material, a microgrid was framed as a small-scale electricity system that can run independently or alongside the main grid, combining power generation, storage, communication, control, and local demand. That mattered because many rural communities are simply too far from national infrastructure for conventional electrification to be practical in the near term.

The deeper we got into the literature, the clearer it became that electricity access is never just about electricity. Our notes linked electrification to better health outcomes, improved education through lighting for evening study, and stronger local productivity, including agriculture and small business activity. That was probably the point where the project shifted for me from being an academic exercise into something much more concrete. It stopped feeling like a technical paper and started feeling like a question about everyday life.

On the technical side, we compared several options commonly discussed for rural microgrids, including solar PV, micro-hydro, diesel, biomass, and wind. From the material that survived, the most promising pathway seemed to be a hybrid approach, especially solar PV combined with micro-hydro and battery storage. Solar made obvious sense because of the region’s strong solar resource, while storage mattered because intermittent generation only becomes useful when the system can deliver power reliably when people actually need it. The project notes also compared lead-acid and lithium-ion batteries, with the usual trade-off between lower upfront cost and better long-term performance.

What I remember most clearly, though, is that we did not romanticize the solution. The project was full of caveats, and that was probably its strongest point. Our outline kept returning to the same issues: tariff design, financial viability, policy support, technical maintenance, investor confidence, and community acceptance. The surviving summary even highlights the risk that poorly planned microgrid projects can be abandoned when investors fail to see a viable return, especially when there is weak institutional support behind the system. Other concerns were just as practical, including the lack of trained local technicians and the possibility of vandalism or dissatisfaction if the project did not align with local expectations.

That was where my team work on the financial modelling really mattered. My section gave the wider context, the development case, and the technology framing, but his contribution pushed the project into more serious territory by asking the hard questions. What would the cost structure actually look like? How would tariffs be paid? Could a rural system like this be sustainable rather than just impressive on paper? Those questions were already flagged in our project boundaries, including prepaid tariffs, LCOE comparisons, and investment risk across different technologies.

One surviving case study in our materials came from Rwamko Village in Rwanda, where a hybrid system using micro-hydro, solar PV, and battery storage reportedly electrified 200 households located about 20 km from the main grid, with an initial capital cost of USD 230,000 and annual operating cost of USD 614. Even if that was not the exact village context I personally had in mind when thinking about Ghana, it still captured the type of decentralized model we were studying: practical, hybrid, and designed for communities that large grids tend to leave behind.
    `
  },
  {
    id: "art-002",
    title: "Unlocking Indonesia's Green Finance Gap: Why Sustainability-Linked Loans Could Drive Industrial Decarbonization. ",
    summary: "A case study on how to use sustainability-linked loans to drive industrial decarbonization in Indonesia.",
    date: "March 30, 2026",
    readTime: "8 min read",
    image: "/image/ewaste1.png",
    content: `
# Introduction

Indonesia generates 1.9 million tons of e-waste annually, making it the largest e-waste producer in Southeast Asia. Yet less than 5% of that waste is formally recycled. Behind that number sits a financing problem that extends far beyond e-waste, it reflects a broader gap in how Indonesian industries access the green financing. Sustainability-Linked Loans (SLLs) are one of the most flexible and underutilized instruments available to close that gap, and Indonesia's industrial sector is only beginning to understand what they offer.

# Why SLL instead of other forms of green financing?

Unlike conventional green loans that tie funds to specific projects, SLLs work differently. They link a borrower's interest rate directly to measurable sustainability performance targets, if you meet your targets, and your cost of capital goes down but if you miss them, and it goes up. This pricing ratchet mechanism, as established by the Loan Market Association's Sustainability Linked Loan Principles, creates a continuous financial incentive for companies to improve their environmental performance across the entire business, not just in ring-fenced project activities. For Indonesia's industrial players, many of whom are beginning to face pressure from international supply chains and domestic regulators alike, this structure is particularly well-suited to the current moment.

# The Indonesian Regulatory Framework

Indonesia's regulatory environment is more ready for SLLs than most stakeholders realise. The Financial Services Authority (OJK) has been progressively building its sustainable finance ecosystem since 2015, and OJK Regulation No. 51/POJK.03/2017 already mandates that financial institutions incorporate ESG aspects into their financing activities. More recently, the release of Indonesia's Taxonomy for Sustainable Finance (TKBI) in 2024 which has updated to Version 2 in February 2025 provides a formal classification system for sustainable economic activities, including e-waste management and recycling. This taxonomy creates the definitional clarity that lenders and borrowers both need to structure SLL agreements with confidence. The framework exists. What's missing is adoption.

# The Challanges

The industrial decarbonization challenge in Indonesia is significant. Achieving the country's Enhanced Nationally Determined Contributions (ENDC) commitments and JETP targets will require an estimated USD 148-263 billion in financing. The power sector has attracted much of the attention, but the industrial sector including manufacturing, materials processing, and waste management remains underfunded in the transition conversation. SLLs offer a pathway to bring private capital into this space without requiring new public expenditure, precisely because they work through existing lending relationships between companies and commercial banks.

Take the circular economy as a concrete case. An e-waste recycling organisation seeking to scale its operations could structure an SLL around three material KPIs: electronic waste recycling rate, material recovery rate, and certified recycler engagement. If the organisation commits to progressively increasing its recycling rate, for example from 10% to 20% over three years against Indonesia's current national baseline of approximately 5% and meets those targets through independently verified annual reporting, it accesses cheaper financing. The organisation's sustainability improvement is rewarded in real financial terms, not just in reputational ones. This is the practical mechanism through which green finance stops being a compliance exercise and starts being a genuine business incentive.

The barriers to broader SLL adoption in Indonesia are real but addressable. Many companies, particularly mid-sized industrial players, lack the baseline data and governance infrastructure needed to set credible Sustainability Performance Targets and meet third-party verification requirements. Capacity building support from research and advocacy organisations helping companies understand what credible KPIs look like, how to align with OJK and LMA frameworks simultaneously, and how to engage lenders on SLL structuring would meaningfully lower the entry cost for first-time borrowers. This is where policy research institutions have a direct role to play, not just in analysing what needs to change, but in translating that analysis into tools and guidance that industrial actors can actually use.

# Conclusion

Indonesia's green finance architecture is more developed than its utilisation suggests. The OJK frameworks are in place. The taxonomy is published. International lenders like HSBC Indonesia have already begun deploying green loan facilities to circular economy businesses in the country. The building blocks already exists, what the industrial sector now needs is a clearer understanding of how to use them and a policy environment that actively encourages first movers to demonstrate what SLL adoption looks like in practice.

Sustainability-Linked Loans are not a silver bullet for industrial decarbonization. But used strategically, they represent one of the few financing mechanisms currently available that aligns private capital incentives directly with national sustainability commitments. For Indonesia to meet its climate targets, green finance cannot remain the domain of large corporations with dedicated ESG teams. It needs to reach the industrial mainstream  	and SLLs, properly supported by policy clarity and capacity building, are one credible way to get there.

    `
  },
  {
    id: "art-003",
    title: "WaveThesis · How does the shape of an aquifer affect injection pressure?",
    summary: "Explore six 3D models of the permeable contact between basalt flows on Iceland’s Reykjanes Peninsula.",
    date: "June 22, 2024",
    readTime: "2 min read",
    image: "/image/wavethesis.png",
    content: `
# From outcrop to model

At Helguvík, I saw a layer of broken rock draped over an uneven lava surface. Water can move along contacts like this between successive basalt flows. I wanted to find out how much the shape of that pathway changes the pressure needed to inject water into a geothermal reservoir.

Winter weather prevented a drone survey, so I built six idealized contacts in TIM. I varied the amplitude between 0.5 and 1 metre and the number of waves from one to three. Each test injected water at 10 °C through a central well at 0.5 kg/s for about 116 days.

# Checking the simulation

I built a radial model with PyTOUGH and compared its pressure response with the Theis analytical solution. A flat 2D grid gave a similar result. Moving to 3D allowed some water to flow into the less permeable rock above and below the contact. I also used the MINC method in AUTOUGH2 to examine how water moved between fractures and the rock matrix.

# What the pressure curves show

In the explorer, select **Case 2**, choose **Same amplitude** below the viewer and click **End of test**. At 1 metre amplitude, the pressure rise at the end of the test was about **49 bar with one wave** and **40 bar with three waves**. Move the time slider back to see how the curves cross early in the test.

These values are estimates from Figures 4.4.4 and 4.4.5. The 3D surfaces have exaggerated heights. I interpolated the colors between the well and selected block curves because the full pressure fields are unavailable. Two appendix panels appear identical, so Case 4 uses the average off-well rise from Cases 2 and 6. The original simulation grid also changed the volume of permeable rock as the shape changed, so I cannot attribute the full difference to geometry alone.

# The next experiment

I would hold permeable volume constant across all six cases, repeat the tests with finer grids and compare the idealized surfaces with drone surveys of fresh lava flows.

`
  }
];
