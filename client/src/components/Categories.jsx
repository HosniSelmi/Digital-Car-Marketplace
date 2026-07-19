const categories = [
  {
    title: 'SUVs', subtitle: 'Versatility for every adventure.',
    image: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5KC0NYc4neioeU_oM2isPcC_9WBDonkpGPuU9soRu2Gh_jLW9MA89js90RYK23MEJPKMpNyGa7dtVgSHScrfW_HbxsU-cOzl2trbY6Z0_6sRp_JKN-9bjTeGPlh3i0pRyBzVWwXg8dsE6mU-HNpJbSwEmwLpFwL3eHOTY9di6Ar-p1-gWXvTJa8oaOf9Zierc_NHfLs9SSxtRdKEdCJWQJfKKKslQ5gfKpRFZyTm4h70_0zadu83t5lUAhXypW5PAMR3qvFVjiaXe')",
    span: 'md:col-span-2', height: 'h-full',
  },
  {
    title: 'Electric', subtitle: null,
    image: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDjnQR0ckrOmvQySEkBe8c1uuLe-8-hvDhfk58WfYK3ixcH-rAY2XoIVrSJeDJGKA-UfkRL-_jx14WLisX0t1T_8hiGGULkbakgc9xJXFANGQkKcJvele3KDwktkbH4ayC4hzdNLDv3YNa76DskmaG2iDBweqI_A7mBVZUH59hsniTRjYInfKbaFjXBVcMGviIFK4TIIALJ5CKQi9Bt_5SttTlPCh0ZHtTwEm924Wr8w47DNSaHo82oo-6oFV_zLkfub7zmWYzIXT_7')",
    span: '', height: 'h-full',
  },
  {
    title: 'Luxury', subtitle: null,
    image: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7txl__ptjX-e7K89SDNjp6FejJvG7N6qMqFESno51sE6vOKbkGcwRt7u0yfOf_ZunmNwRqHDtCmXTRhsU3xgi0RHIqvyUNiryZ4knF-btO2T8AGJcClvxXlJ-lIAZnSGjwYARORcLsFxUfJxHpbAido2Rs3PiR9Hvb96yZdJLbSnBCyPSPIItIBL3JPqbaf4nWtJTpD37Cr59T-FWVrm5dcnJiRFjZYJ3yQSmcwxpOaoEzcdwl8DEcH9UrkZPoYtN9f2bBIDnyKFo')",
    span: '', height: 'h-full',
  },
  {
    title: 'Trucks', subtitle: 'Unmatched power and utility.',
    image: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9HYREjSBzqBFC2Os6mGh7ZRWO_m_KpTpcsJ-CvQXJhjvvoShkGwfsysaub-8QJvVJVhPIZyCfPKNZs_-6OaZpPKkVux0J5DD1jBQ8uIju-wVD9mWRdBIo-hRoXQRsb_SLwqo90ESKFyNShJHou7h3UuIBHgxnjXkZ884F4jTA8QEU_dKt-nEtYkaj-ni4vHMfhhWDciEo4X3AJbG7fiCeRfaTxUghTaO0VFVt90e5u4-meWM6bwAtC66clLjPpHFlpQKf2BhD2r4f')",
    span: 'md:col-span-2', height: 'h-full',
  },
];

export default function Categories() {
  return (
    <section className="py-section-gap max-w-container-max mx-auto px-margin-desktop">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-headline-md text-on-surface">Browse by Lifestyle</h2>
        <a className="text-primary font-bold text-label-bold hover:underline" href="#">View All Categories</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-[500px]">
        {categories.map((cat, i) => (
          <div
            key={i}
            className={`${cat.span} relative rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all ${cat.height}`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: cat.image }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-headline-md mb-2">{cat.title}</h3>
              {cat.subtitle && <p className="text-body-md opacity-80">{cat.subtitle}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
