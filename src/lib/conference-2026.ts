import main from "@/assets/conference-2026-main.webp.asset.json";
import audience from "@/assets/conference-2026-audience.webp.asset.json";
import portrait from "@/assets/conference-2026-portrait.webp.asset.json";
import team from "@/assets/conference-2026-team.webp.asset.json";
import panel from "@/assets/conference-2026-panel.webp.asset.json";
import participants from "@/assets/conference-2026-participants.webp.asset.json";
import community from "@/assets/conference-2026-community.webp.asset.json";
import presentation from "@/assets/conference-2026-presentation.webp.asset.json";
import results from "@/assets/conference-2026-results.webp.asset.json";

type Language = "ka" | "en";
type ConferenceCopy = {
  eyebrow: string;
  title: string;
  overview: string;
  details: { label: string; value: string }[];
  roleTitle: string;
  role: string;
  contributions: string[];
  collaborationNote: string;
  videoTitle: string;
  galleryTitle: string;
  journeyTitle: string;
  journey: string;
  prioritiesTitle: string;
  priorities: string[];
  perspectiveTitle: string;
  perspective: string;
  belief: string;
  officialLink: string;
  enlarge: string;
  galleryDialogTitle: string;
  galleryDialogDescription: string;
  previous: string;
  next: string;
  close: string;
};

export const conference2026: Record<Language, ConferenceCopy> = {
  ka: {
    eyebrow: "გამორჩეული ლიდერული პროექტი · PMI Tbilisi, Georgia Chapter",
    title: "პროექტების მართვის წლიური კონფერენცია 2026 - შედეგების შექმნა: პროექტები, რომლებიც ღირებულებას ქმნიან",
    overview: "მნიშვნელოვანი პროფესიული ლიდერული მიღწევა, რომელიც აერთიანებს სტრატეგიულ კომუნიკაციებს, გუნდის კოორდინაციასა და ღონისძიების ერთობლივად განხორციელებას.",
    details: [
      { label: "ორგანიზატორი", value: "PMI Tbilisi, Georgia Chapter" },
      { label: "თარიღი", value: "16 დეკემბერი, 2026" },
      { label: "ადგილი", value: "The Biltmore Hotel Tbilisi" },
    ],
    roleTitle: "ჩემი როლი და ლიდერული წვლილი",
    role: "მარკეტინგის, კომუნიკაციებისა და სოციალური მედიის დირექტორი | PMI Tbilisi, Georgia Chapter",
    contributions: [
      "ვხელმძღვანელობდი მარკეტინგის, კომუნიკაციებისა და სოციალური მედიის გუნდს, რომელიც პასუხისმგებელი იყო ღონისძიების მარკეტინგზე, პოპულარიზაციასა და კომუნიკაციებზე.",
      "პროექტის მენეჯერთან და საპროექტო გუნდთან ერთად მონაწილეობას ვიღებდი ღონისძიების საერთო ორგანიზების ხელმძღვანელობასა და კოორდინაციაში.",
      "წვლილი შევიტანე სტრატეგიულ დაგეგმვაში, გუნდის კოორდინაციაში, დაინტერესებულ მხარეებთან კომუნიკაციასა და ღონისძიების განხორციელებაში.",
      "კონფერენციაზე წარვადგინე მარკეტინგის, კომუნიკაციებისა და სოციალური მედიის მიმართულების 2026 წლის წლიური მიღწევები და შედეგები.",
    ],
    collaborationNote: "ღონისძიება განხორციელდა პროექტის მენეჯერის, საპროექტო გუნდისა და მარკეტინგის გუნდის ერთობლივი ლიდერული ძალისხმევით.",
    videoTitle: "კონფერენციის მიმოხილვა | პროექტების მართვის წლიური კონფერენცია 2026",
    galleryTitle: "კონფერენციის ფოტოგალერეა",
    journeyTitle: "ჩემი გზა PMI-ში",
    journey: "PMI Tbilisi, Georgia Chapter-ს 2022 წელს მოხალისეობით შევუერთდი, შემდეგ მარკეტინგის გუნდის ლიდერი გავხდი და 2025 წლიდან ვიკავებ მარკეტინგის, კომუნიკაციებისა და სოციალური მედიის დირექტორის პოზიციას.",
    prioritiesTitle: "სტრატეგიული პრიორიტეტები",
    priorities: [
      "PMI-ის ბრენდის ცნობადობისა და ხილვადობის გაძლიერება.",
      "სტრატეგიული კომუნიკაციებისა და ციფრული არხების განვითარება.",
      "პროექტების მართვის პროფესიული საზოგადოების ზრდა და პარტნიორობების გაფართოება.",
      "მოხალისე გუნდების ფორმირება და განვითარება.",
    ],
    perspectiveTitle: "ლიდერობის ხედვა",
    perspective: "2026 წლის ყველაზე ღირებული მიღწევა იყო ისეთი გუნდის შექმნა, რომელიც გაერთიანებულია საერთო მიზნების გარშემო და იდეებს მნიშვნელოვან შედეგებად აქცევს.",
    belief: "მჯერა, რომ მნიშვნელოვანი ცვლილება ადამიანებით იწყება და ჭეშმარიტი ლიდერობა სხვებისთვის ზრდის შესაძლებლობების შექმნაა.",
    officialLink: "კონფერენციის ოფიციალური ვებგვერდი →",
    enlarge: "ფოტოს გადიდება",
    galleryDialogTitle: "კონფერენციის ფოტოგალერეა",
    galleryDialogDescription: "ფოტოები დაათვალიერეთ ისრებით. დასახურად დააჭირეთ Escape-ს.",
    previous: "წინა ფოტო",
    next: "შემდეგი ფოტო",
    close: "გალერეის დახურვა",
  },
  en: {
    eyebrow: "Featured Leadership Project · PMI Tbilisi, Georgia Chapter",
    title: "Project Management Annual Conference 2026 - Delivering Impact: Projects That Create Value",
    overview: "A key professional leadership achievement bringing together strategic communications, team coordination and collaborative event delivery.",
    details: [
      { label: "Organizer", value: "PMI Tbilisi, Georgia Chapter" },
      { label: "Date", value: "December 16, 2026" },
      { label: "Venue", value: "The Biltmore Hotel Tbilisi" },
    ],
    roleTitle: "My Role and Leadership Contribution",
    role: "Director of Marketing, Communications & Social Media | PMI Tbilisi, Georgia Chapter",
    contributions: [
      "Led the Marketing, Communications & Social Media team responsible for the event's marketing, promotion and communications.",
      "Together with the project manager and the project team, helped lead and coordinate the overall event organization.",
      "Contributed to strategic planning, team coordination, stakeholder communication and event delivery.",
      "Presented the 2026 annual achievements and results of the Marketing, Communications & Social Media direction during the conference.",
    ],
    collaborationNote: "The conference was delivered through the collaborative leadership of the project manager, project team and marketing team.",
    videoTitle: "Conference Highlights | Project Management Annual Conference 2026",
    galleryTitle: "Conference Photo Gallery",
    journeyTitle: "My PMI Journey",
    journey: "I joined PMI Tbilisi, Georgia Chapter as a volunteer in 2022, later became the Marketing Team Lead, and have served as Director of Marketing, Communications & Social Media since 2025.",
    prioritiesTitle: "Strategic Priorities",
    priorities: [
      "Strengthening PMI brand awareness and visibility.",
      "Developing strategic communications and digital channels.",
      "Growing the professional project management community and expanding partnerships.",
      "Building and developing volunteer teams.",
    ],
    perspectiveTitle: "Leadership Perspective",
    perspective: "The most valuable achievement of 2026 was building a team united around shared goals, transforming ideas into meaningful results.",
    belief: "I believe meaningful change starts with people, and true leadership is about creating opportunities for others to grow.",
    officialLink: "Visit the Official Conference Website →",
    enlarge: "Enlarge photo",
    galleryDialogTitle: "Conference photo gallery",
    galleryDialogDescription: "Browse with the arrow buttons or arrow keys. Press Escape to close.",
    previous: "Previous photo",
    next: "Next photo",
    close: "Close gallery",
  },
};

const assetOrigin = "https://nanalobjanidzepm.lovable.app";
const photo = (asset: { url: string }, ka: string, en: string) => ({
  url: assetOrigin + asset.url,
  alt: { ka, en },
});

export const conferencePhotos = [
  photo(main, "ნანა ლობჯანიძე კონფერენციის სცენაზე წლიური შედეგების წარდგენისას", "Nana Lobjanidze presenting annual results on the conference stage"),
  photo(audience, "კონფერენციის დარბაზი და მარკეტინგის მიმართულების შედეგების პრეზენტაცია", "Conference audience and a presentation of the marketing direction's results"),
  photo(portrait, "ნანა ლობჯანიძე კონფერენციის დარბაზში", "Nana Lobjanidze in the conference hall"),
  photo(team, "კონფერენციის გუნდი სცენაზე", "The conference team on stage"),
  photo(panel, "კონფერენციის პანელური დისკუსია", "Conference panel discussion"),
  photo(participants, "კონფერენციის მონაწილეები დარბაზში", "Conference participants in the audience"),
  photo(community, "პრეზენტაციის სლაიდი - Meet the People Behind the Impact", "Presentation slide - Meet the People Behind the Impact"),
  photo(presentation, "ნანა ლობჯანიძე კონფერენციის მონაწილეების წინაშე", "Nana Lobjanidze speaking to conference participants"),
  photo(results, "კონფერენციაზე მარკეტინგისა და კომუნიკაციების შედეგების პრეზენტაცია", "Presentation of marketing and communications results at the conference"),
];
