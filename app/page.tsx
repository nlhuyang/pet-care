import {
  ArrowRight,
  Bath,
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  PawPrint,
  Phone,
  Plus,
  Scissors,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";

const sectionInner = "mx-auto w-[min(1180px,calc(100%_-_32px))]";
const buttonBase =
  "inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg font-bold transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(44,37,27,0.15)]";
const primaryButton = `${buttonBase} bg-[var(--brand)] px-[18px] text-white shadow-[0_10px_24px_rgba(45,125,114,0.22)]`;
const ghostButton = `${buttonBase} border border-[var(--line)] bg-white px-4 text-[var(--brand-dark)]`;

const services = [
  {
    icon: Bath,
    title: "精致洗护",
    copy: "温水沐浴、两遍冲洗、耳眼清洁、吹干梳顺，适合日常清洁。",
  },
  {
    icon: Scissors,
    title: "造型修剪",
    copy: "按品种、毛量和生活习惯设计造型，兼顾可爱度和打理难度。",
  },
  {
    icon: ShieldCheck,
    title: "皮毛护理",
    copy: "针对打结、掉毛、干燥、敏感皮肤做深层梳理和保湿护理。",
  },
  {
    icon: Home,
    title: "接送寄养",
    copy: "同城接送、短时看护、洗护后休息区等待，适合忙碌家庭。",
  },
];

const prices = [
  {
    badge: "日常清洁",
    title: "基础洗护",
    price: "¥88",
    items: ["温和沐浴与吹干", "耳眼清洁与脚底毛", "指甲修剪与基础梳理"],
    featured: false,
  },
  {
    badge: "热门选择",
    title: "精致洗护造型",
    price: "¥168",
    items: ["基础洗护全流程", "全身修剪或局部造型", "毛发柔顺护理"],
    featured: true,
  },
  {
    badge: "深度护理",
    title: "皮毛养护",
    price: "¥238",
    items: ["开结与废毛梳理", "低敏保湿护理", "护理记录与回家建议"],
    featured: false,
  },
];

const gallery = [
  {
    src: "https://images.pexels.com/photos/19145885/pexels-photo-19145885.jpeg?cs=srgb&dl=pexels-goochie-poochie-19145885.jpg&fm=jpg",
    alt: "洗护后开心的狗狗",
    caption: "蓬松修剪",
  },
  {
    src: "https://images.pexels.com/photos/20329051/pexels-photo-20329051.jpeg?cs=srgb&dl=pexels-nadin-sh-78971847-20329051.jpg&fm=jpg",
    alt: "猫咪护理",
    caption: "猫咪护理",
  },
  {
    src: "https://images.pexels.com/photos/19145897/pexels-photo-19145897.jpeg?cs=srgb&dl=pexels-goochie-poochie-19145897.jpg&fm=jpg",
    alt: "大型犬洗护",
    caption: "大型犬洗护",
  },
  {
    src: "https://images.pexels.com/photos/6816837/pexels-photo-6816837.jpeg?cs=srgb&dl=pexels-gustavo-fring-6816837.jpg&fm=jpg",
    alt: "小型犬造型",
    caption: "小型犬造型",
  },
  {
    src: "https://images.pexels.com/photos/3791591/pexels-photo-3791591.jpeg?cs=srgb&dl=pexels-yuliya-kota-2099022-3791591.jpg&fm=jpg",
    alt: "猫咪肖像",
    caption: "低敏清洁",
  },
];

const reviews = [
  {
    copy: "我家比熊很怕吹风，这里会先陪它适应声音。洗完回家毛很蓬，耳朵也清理得很干净。",
    name: "豆豆妈妈",
  },
  {
    copy: "价格提前说清楚，不会临时加一堆项目。修剪后的造型很自然，回家也好打理。",
    name: "奶盖爸爸",
  },
  {
    copy: "猫咪洗护很有耐心，全程会发照片。护理师还提醒了脚垫干裂的问题，很细心。",
    name: "小栗子主人",
  },
];

function SectionHead({
  title,
  copy,
  light = false,
}: {
  title: string;
  copy: string;
  light?: boolean;
}) {
  return (
    <div className="mb-[34px] flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
      <h2 className="max-w-[720px] text-[clamp(30px,4vw,48px)] leading-[1.12] font-black tracking-normal">
        {title}
      </h2>
      <p
        className={`max-w-[430px] ${
          light ? "text-white/70" : "text-[var(--muted)]"
        }`}
      >
        {copy}
      </p>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-[rgba(231,220,202,0.72)] bg-[rgba(255,250,241,0.88)] backdrop-blur-[18px]">
      <nav
        className={`${sectionInner} flex min-h-16 items-center justify-between gap-5 md:min-h-[72px]`}
        aria-label="主导航"
      >
        <a
          className="flex items-center gap-2.5 font-extrabold whitespace-nowrap"
          href="#top"
          aria-label="暖爪宠物洗护首页"
        >
          <span className="grid size-[38px] place-items-center rounded-full bg-[var(--brand)] text-white">
            <PawPrint size={21} aria-hidden="true" />
          </span>
          <span className="max-w-[8em] overflow-hidden text-ellipsis md:max-w-none">
            暖爪宠物洗护
          </span>
        </a>
        <div className="hidden items-center gap-6 text-[15px] text-[#4f4942] md:flex">
          <a href="#services">服务</a>
          <a href="#pricing">价目</a>
          <a href="#gallery">作品</a>
          <a href="#booking">预约</a>
        </div>
        <div className="flex items-center gap-2.5">
          <a className={`${ghostButton} hidden md:inline-flex`} href="tel:4008810520">
            <Phone size={18} aria-hidden="true" />
            400-881-0520
          </a>
          <a
            className={`${buttonBase} size-[42px] border border-[var(--line)] bg-white text-[var(--brand-dark)]`}
            href="#booking"
            aria-label="立即预约"
          >
            <CalendarCheck size={19} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="hero-bg flex min-h-[88vh] items-end pt-[92px] pb-[62px] text-white md:min-h-[86vh] md:pt-28"
      aria-label="暖爪宠物洗护首屏"
    >
      <div
        className={`${sectionInner} grid grid-cols-1 items-end gap-[30px] lg:grid-cols-[minmax(0,670px)_1fr]`}
      >
        <div>
          <div className="mb-[18px] inline-flex items-center gap-2 text-[15px] font-bold text-[#fff0d4]">
            <Sparkles size={18} aria-hidden="true" />
            猫犬洗护、造型、护理一站完成
          </div>
          <h1 className="max-w-[12em] text-[clamp(42px,6vw,78px)] leading-[1.02] font-black tracking-normal">
            暖爪宠物洗护
          </h1>
          <p className="mt-6 max-w-[610px] text-[clamp(17px,2vw,21px)] text-white/85">
            用温和产品、独立洗护间和可视化流程，让每只小朋友干净、放松、好看地回家。
          </p>
          <div className="mt-[34px] flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className={primaryButton} href="#booking">
              <CalendarPlus size={18} aria-hidden="true" />
              预约到店
            </a>
            <a
              className={`${buttonBase} border border-white/40 bg-white/10 px-4 text-white backdrop-blur-xl`}
              href="#services"
            >
              <Scissors size={18} aria-hidden="true" />
              查看服务
            </a>
          </div>
        </div>
        <div
          className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:self-end"
          aria-label="门店亮点"
        >
          {[
            ["30+", "项洗护细节检查"],
            ["1v1", "单宠专属护理"],
            ["98%", "老客复约好评"],
          ].map(([value, label]) => (
            <div
              className="min-h-[118px] rounded-lg border border-white/30 bg-[rgba(255,250,241,0.12)] p-[18px] backdrop-blur-xl"
              key={value}
            >
              <strong className="block text-[clamp(25px,3vw,38px)] leading-none">
                {value}
              </strong>
              <span className="mt-2.5 block text-sm text-white/80">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-[var(--paper)] py-16 md:py-[86px]" id="services">
      <div className={sectionInner}>
        <SectionHead
          title="从基础清洁到造型护理，按宠物状态安排节奏"
          copy="洗前沟通毛发、皮肤、性格和近期健康情况，避免赶流程，让宠物更安心。"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, copy }) => (
            <article
              className="flex min-h-[260px] flex-col justify-between rounded-lg border border-[var(--line)] bg-white p-[22px] shadow-[0_10px_28px_rgba(44,37,27,0.07)]"
              key={title}
            >
              <div>
                <span className="grid size-12 place-items-center rounded-lg bg-[#dff1ed] text-[var(--brand-dark)]">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-[22px] text-[22px] leading-tight font-black">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] text-[var(--muted)]">{copy}</p>
              </div>
              <a
                className="mt-[22px] inline-flex items-center gap-1.5 font-extrabold text-[var(--brand-dark)]"
                href="#booking"
              >
                预约此项 <ArrowRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-[var(--soft)] py-16 md:py-[86px]" id="about">
      <div
        className={`${sectionInner} grid grid-cols-1 items-center gap-11 lg:grid-cols-[1.02fr_0.98fr]`}
      >
        <div
          className="grid grid-cols-1 items-end gap-3.5 sm:grid-cols-[1fr_0.72fr]"
          aria-label="门店环境"
        >
          <Image
            className="aspect-[4/5] w-full rounded-lg object-cover shadow-[var(--shadow)]"
            src="https://images.pexels.com/photos/19145885/pexels-photo-19145885.jpeg?cs=srgb&dl=pexels-goochie-poochie-19145885.jpg&fm=jpg"
            alt="洗护后的狗狗"
            width={900}
            height={1125}
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
          <Image
            className="aspect-[4/4.7] w-full rounded-lg object-cover shadow-[var(--shadow)] sm:mb-[42px]"
            src="https://images.pexels.com/photos/20329051/pexels-photo-20329051.jpeg?cs=srgb&dl=pexels-nadin-sh-78971847-20329051.jpg&fm=jpg"
            alt="猫咪护理"
            width={720}
            height={846}
            sizes="(min-width: 1024px) 34vw, 100vw"
          />
        </div>
        <div>
          <div className="mb-[18px] inline-flex items-center gap-2 text-[15px] font-bold text-[var(--brand-dark)]">
            <HeartHandshake size={18} aria-hidden="true" />
            更温柔的洗护体验
          </div>
          <h2 className="text-[clamp(30px,4vw,48px)] leading-[1.12] font-black">
            先安抚，再洗护；先观察，再修剪。
          </h2>
          <p className="mt-[18px] text-[var(--muted)]">
            我们把洗护过程拆成可控的小步骤。胆小、年长、第一次到店的宠物会获得更慢的适应时间，护理师会同步记录皮肤、耳朵、脚垫和毛发状态。
          </p>
          <ul className="mt-7 grid list-none gap-4 p-0">
            {[
              "独立洗护台和消毒后的专用工具，避免交叉使用。",
              "可选低敏香波、无香护理和幼宠温和流程。",
              "洗护完成后发送护理建议，方便回家继续打理。",
            ].map((item) => (
              <li className="grid grid-cols-[28px_1fr] gap-3 text-[#403b35]" key={item}>
                <CheckCircle2 className="text-[var(--brand)]" size={21} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="bg-[var(--paper)] py-16 md:py-[86px]" id="pricing">
      <div className={sectionInner}>
        <SectionHead
          title="清楚透明的服务价目"
          copy="实际价格会按体型、毛量、打结程度和宠物配合度调整，到店前可先发照片预估。"
        />
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {prices.map((price) => (
            <article
              className={`relative overflow-hidden rounded-lg border bg-white p-7 ${
                price.featured
                  ? "border-[rgba(45,125,114,0.45)] shadow-[var(--shadow)]"
                  : "border-[var(--line)] shadow-[0_10px_28px_rgba(44,37,27,0.07)]"
              }`}
              key={price.title}
            >
              <span className="inline-flex min-h-7 items-center rounded-full bg-[#dff1ed] px-2.5 text-[13px] font-extrabold text-[var(--brand-dark)]">
                {price.badge}
              </span>
              <h3 className="mt-[18px] text-[25px] font-black">{price.title}</h3>
              <div className="mt-2.5 text-[40px] leading-none font-black">
                {price.price}{" "}
                <small className="text-[15px] font-semibold text-[var(--muted)]">
                  起
                </small>
              </div>
              <ul className="my-6 grid list-none gap-3 p-0 text-[var(--muted)]">
                {price.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className={price.featured ? primaryButton : ghostButton} href="#booking">
                {price.featured ? (
                  <CalendarPlus size={18} aria-hidden="true" />
                ) : (
                  <Plus size={18} aria-hidden="true" />
                )}
                {price.featured ? "立即预约" : "选择套餐"}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="bg-[#243a37] py-16 text-white md:py-[86px]" id="gallery">
      <div className={sectionInner}>
        <SectionHead
          title="干净、蓬松、精神的回家时刻"
          copy="每次洗护结束都会检查毛发干爽度、脚垫清洁和耳部状态，再安排休息等待。"
          light
        />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:auto-rows-[230px] lg:grid-cols-[1.3fr_0.85fr_0.85fr] lg:auto-rows-[210px]">
          {gallery.map((item, index) => (
            <figure
              className={`group relative m-0 overflow-hidden rounded-lg bg-[#172825] ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
              key={item.caption}
            >
              <Image
                className="size-full object-cover transition duration-300 group-hover:scale-105"
                src={item.src}
                alt={item.alt}
                width={900}
                height={700}
                sizes={
                  index === 0
                    ? "(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                    : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                }
              />
              <figcaption className="absolute bottom-3.5 left-3.5 rounded-md bg-black/40 px-2.5 py-[7px] text-sm font-bold text-white backdrop-blur-[10px]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-[var(--paper)] py-16 md:py-[86px]" id="reviews">
      <div className={sectionInner}>
        <SectionHead
          title="附近养宠家庭的真实反馈"
          copy="熟悉每只宠物的习惯，才是长期护理里最重要的一件事。"
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              className="rounded-lg border border-[var(--line)] bg-white p-6 shadow-[0_10px_28px_rgba(44,37,27,0.07)]"
              key={review.name}
            >
              <div className="tracking-[2px] text-[var(--sun)]" aria-label="五星评价">
                ★★★★★
              </div>
              <p className="mt-3.5 text-[#4f4942]">{review.copy}</p>
              <div className="mt-5 font-black">{review.name}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreMap() {
  return (
    <div
      className="mt-6 overflow-hidden rounded-lg border border-[rgba(214,205,187,0.88)] bg-white shadow-[0_18px_40px_rgba(34,43,39,0.1)]"
      aria-label="暖爪宠物洗护门店位置示意图"
    >
      <Image
        className="aspect-[1400/860] w-full object-cover"
        src="/assets/store-location-map.png"
        alt="暖爪宠物洗护位于上海市普陀区宜川路街道陕西北路 1620 号的地图标记"
        width={1400}
        height={860}
        sizes="(min-width: 1024px) 40vw, 100vw"
      />
    </div>
  );
}

function Booking() {
  return (
    <section className="bg-[var(--soft)] py-16 md:py-[86px]" id="booking">
      <div
        className={`${sectionInner} grid grid-cols-1 items-start gap-9 lg:grid-cols-[0.88fr_1.12fr]`}
      >
        <div>
          <div className="mb-[18px] inline-flex items-center gap-2 text-[15px] font-bold text-[var(--brand-dark)]">
            <MapPin size={18} aria-hidden="true" />
            到店与预约
          </div>
          <h2 className="text-[clamp(30px,4vw,48px)] leading-[1.12] font-black">
            预约前发一张宠物近照，我们可以先估时估价。
          </h2>
          <div className="mt-6 grid gap-4">
            {[
              {
                icon: Clock3,
                title: "营业时间",
                copy: "周一至周日 10:00 - 21:00",
              },
              {
                icon: Navigation,
                title: "门店地址",
                copy: "上海市普陀区宜川路街道陕西北路 1620 号",
              },
              {
                icon: MessageCircle,
                title: "微信咨询",
                copy: "WarmPawsCare",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div className="grid grid-cols-[42px_1fr] items-center gap-3" key={title}>
                <span className="grid size-[42px] place-items-center rounded-lg bg-[#dff1ed] text-[var(--brand-dark)]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <strong>{title}</strong>
                  <br />
                  {copy}
                </div>
              </div>
            ))}
          </div>
          <StoreMap />
        </div>
        <div className="rounded-lg border border-[var(--line)] bg-white p-[30px] shadow-[var(--shadow)]">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#172825] py-[30px] text-white/70">
      <div className={`${sectionInner} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
        <strong className="text-white">暖爪宠物洗护</strong>
        <span>温柔洗护，干净回家。电话：400-881-0520</span>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="overflow-hidden">
        <Hero />
        <Services />
        <About />
        <Pricing />
        <Gallery />
        <Reviews />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
