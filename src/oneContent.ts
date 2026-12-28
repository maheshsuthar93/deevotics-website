// Keep long-form copy out of the client-side page registry.
export const features = {
  "cut-optimization": {
    title: "Panel Cutting Optimization Software",
    description:
      "Plan sheet layouts for furniture parts with grain direction, blade width and available offcuts in mind. See how Deevotics One handles a cabinet cut list.",
    problem:
      "A cutting plan can look efficient on paper and still leave a door short of material. The saw removes a strip on every pass, and turning a door sideways can put its grain across the cabinet.",
    heading: "How a cabinet cut list becomes a sheet layout",
    steps: [
      "Group the required pieces by material. Keep door fronts separate from carcass panels if their finishes or thicknesses differ.",
      "Set the kerf, the width of material removed by the blade. Specify grain direction for parts that must face a particular way.",
      "Use Deevotics One to fit pieces to available sheets and offcuts. Review the layout against the order before handing it to the saw operator.",
    ],
    example:
      "Two 600 mm parts appear to fit across a 1,200 mm panel. With a 3 mm cut between them, they need at least 1,203 mm before any edge trimming. Checking the layout first gives the planner time to choose another sheet.",
    faq: [
      [
        "Can I rotate every part to save material?",
        "Only when the design allows it. A plain internal shelf may allow rotation while a visible door must follow the specified grain.",
      ],
      [
        "What should I bring to a sheet cutting optimization software demo?",
        "Bring a sample cut list with quantities, board sizes, thicknesses and grain restrictions. Include the actual kerf used on your saw.",
      ],
    ],
    related: ["inventory-management", "offcut-management"],
  },
  "production-management": {
    title: "Furniture Production Management Software",
    description:
      "Follow individual pieces from cutting to packing and dispatch. See how furniture factories use labels, process tracking and shipment status in Deevotics One.",
    problem:
      "A kitchen order can be nearly complete while one missing end panel holds up installation. Counting finished cabinets alone tells the supervisor little about which piece still needs work.",
    heading: "Follow one panel from the saw to dispatch",
    steps: [
      "Identify each cut piece with a label tied to the order. Use that identity when similar panels move between workstations.",
      "Review the production steps for the piece in Deevotics One. At the shift handover, check which pieces still need work before promising a packing date.",
      "Group finished pieces into packages and follow the shipment from dispatch through transit to delivery.",
    ],
    example:
      "Two identical white panels belong to different kitchens. Before packing, match each label to its order and manually check dimensions, finish and edge condition. This quality control step helps the team catch a mix-up while both panels are still in the factory.",
    faq: [
      [
        "What should a supervisor check at shift change?",
        "Start with the next shipment. Compare the pieces needed for its packages with the steps still outstanding for each piece.",
      ],
      [
        "How does packing differ from shipment tracking?",
        "Packing records which pieces travel together. Shipment status tells the dispatch team whether the consignment has left the factory, is in transit or has been delivered.",
      ],
    ],
    related: ["order-management", "cut-optimization"],
  },
  "inventory-management": {
    title: "Furniture Inventory Management Software",
    description:
      "Check sheet sizes, material availability and warehouse stock before allocating boards to furniture orders. Follow receipts and transfers in Deevotics One.",
    problem:
      "A stock count of ten boards does not tell a planner whether there is a matching pair for a wardrobe. The sheets might be in another warehouse, have the wrong thickness or be too short.",
    heading: "Check usable sheet stock before releasing an order",
    steps: [
      "Receive sheets against the appropriate warehouse. Record material, dimensions, thickness and quantity so planners can distinguish similar boards.",
      "Review physical sheets in Deevotics One against the part list. Check that the available length and grain direction suit the longest visible panel.",
      "Record warehouse transfers and review inventory transactions when the rack count differs from the recorded balance.",
    ],
    example:
      "An order needs two 2,100 mm wardrobe sides. Three 1,800 mm lengths may provide more total area than the job requires, but none can supply a continuous side. Check individual sheet dimensions before purchasing more material or releasing the cutting plan.",
    faq: [
      [
        "When should a warehouse transfer be recorded?",
        "Record the movement when stock changes location. Check the sending and receiving warehouses together before treating a difference as missing material.",
      ],
      [
        "How should we investigate a stock mismatch?",
        "Pick one material and thickness, count it at one location and compare recent receipts and transfers with physical sheets. Check reusable offcuts separately.",
      ],
    ],
    related: ["offcut-management", "cut-optimization"],
  },
  "offcut-management": {
    title: "Offcut Management Software for Furniture Makers",
    description:
      "Record reusable sheet remnants by size and material. Check offcuts against future furniture parts before opening a full sheet in Deevotics One.",
    problem:
      "A stack of unmarked remnants takes up valuable rack space. Even when a shelf could come from a leftover panel, the operator may open a fresh sheet because the usable size is unknown.",
    heading: "Return reusable offcuts to the next cutting plan",
    steps: [
      "After cutting, separate usable rectangles from scraps. Measure the clean area inside chipped edges and mark any grain restriction.",
      "Record the offcut in Deevotics One with its dimensions and material. Keep the physical piece where the next operator can find it.",
      "When another order uses that material, review available offcuts in the cutting layout before allocating a full sheet.",
    ],
    example:
      "A 760 × 410 mm remnant could supply a 720 × 360 mm shelf. Check the thickness, finish and grain first. Then allow for trimming and saw cuts. If damage reduces the usable width to 350 mm, the remnant belongs on a different job.",
    faq: [
      [
        "What is the smallest offcut worth keeping?",
        "Use the smallest part you make regularly as a starting point. Add cutting allowance and consider whether the material is likely to be ordered again.",
      ],
      [
        "Can equal areas be used interchangeably?",
        "No. A long strip and a square can have the same area. Compare both dimensions in an allowed orientation before choosing a remnant.",
      ],
    ],
    related: ["cut-optimization", "inventory-management"],
  },
  "order-management": {
    title: "Order Management for Modular Furniture Factories",
    description:
      "Organize furniture projects into orders, items, parts and individual pieces. See how Deevotics One connects a modular kitchen order to the cutting team.",
    problem:
      "A kitchen project may contain repeated cabinets with slightly different sizes. If the shop receives only a list of dimensions, it can be difficult to tell which panel belongs to which cabinet.",
    heading: "Turn a modular kitchen order into a piece list",
    steps: [
      "Group the customer’s work under a project. Use orders to separate work that has different production or delivery requirements.",
      "Add each cabinet as an item. Define its parts with dimensions, material and quantities, including any grain requirements.",
      "Review the individual pieces in Deevotics One before planning cuts. Compare the totals with the approved design so missing shelves or extra sides are easier to spot.",
    ],
    example:
      "For three identical base cabinets with two sides and one bottom each, the team needs six sides and three bottoms. If one cabinet changes width, check which bottoms change before sending the list to cutting. Keep the sides tied to the correct cabinet even if they share a layout.",
    faq: [
      [
        "What is the difference between a part and a piece?",
        "A part describes what to make, such as a cabinet side of a given size. Each physical copy needed for the order is a piece.",
      ],
      [
        "How should we evaluate modular furniture manufacturing software?",
        "Bring a sample project with two cabinet sizes. Ask the team to trace a single side from its order through the cut list and into a package.",
      ],
    ],
    related: ["production-management", "cut-optimization"],
  },
} satisfies Record<
  string,
  {
    title: string;
    description: string;
    problem: string;
    heading: string;
    steps: string[];
    example: string;
    faq: string[][];
    related: string[];
  }
>;

export const guides = {
  "reduce-material-waste": {
    title: "How to Reduce Material Waste in Furniture Manufacturing",
    description:
      "Audit one cutting job, separate reusable remnants from scrap and identify the source of material loss before changing your factory’s cutting process.",
    sections: [
      [
        "Start with one material and one job",
        "Choose a completed job with a known cut list. Keep different board thicknesses and finishes separate. Record the area of every full sheet and offcut issued to that job, using the same units throughout.",
      ],
      [
        "Account for the material that came back",
        "Measure accepted parts and the usable rectangles returned to stock. Subtract both areas from the area issued. The remainder includes saw cuts, trimming, rejected pieces and any unexplained difference. Count a returned remnant once, even if it is used again tomorrow.",
      ],
      [
        "Work through a sample sheet",
        "A 2,400 × 1,200 mm sheet contains 2.88 m². If accepted parts account for 2.10 m² and reusable offcuts account for 0.48 m², the balance is 0.30 m². Check the cutting plan and rejected parts before attributing that balance to poor layout.",
      ],
      [
        "Choose one change for the next run",
        "If repeated cuts caused the loss, compare the part list with the latest drawing. If usable remnants went missing, assign a rack and record the dimensions before the shift ends. If narrow strips dominate, compare alternative layouts using the same blade width and grain rules.",
      ],
      [
        "Check whether the change helped",
        "Repeat the calculation on a comparable order. Track whether saved remnants are actually used. A growing pile of recorded offcuts can make the figures look better without reducing the number of new boards issued.",
      ],
    ],
    related: ["cut-optimization", "offcut-management"],
  },
};

export const contentPages = [
  ...Object.entries(features).map(([slug, content]) => ({
    path: "products/one/" + slug,
    content,
  })),
  ...Object.entries(guides).map(([slug, content]) => ({
    path: "resources/" + slug,
    content,
  })),
];
export type Content = (typeof contentPages)[number]["content"];
