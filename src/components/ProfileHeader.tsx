import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <section className="mb-8 text-center">
      <div className="mx-auto mb-5 grid h-[132px] w-[132px] place-items-center overflow-hidden rounded-full bg-gradient-to-br from-sky-400 via-sky-500 to-sky-600 text-4xl font-bold text-white shadow-[0_0_0_4px_rgba(255,255,255,0.95),0_10px_24px_-6px_rgba(14,165,233,0.5)] dark:shadow-[0_0_0_4px_rgba(30,41,59,0.9),0_10px_24px_-6px_rgba(14,165,233,0.5)] sm:h-[148px] sm:w-[148px] sm:text-[40px]">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`${profile.name} 프로필 사진`}
            width={148}
            height={148}
            priority
            unoptimized={profile.photo.endsWith(".svg")} // SVG는 이미지 최적화 대상이 아님
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{profile.initials}</span>
        )}
      </div>
      <h1 className="mb-2 text-[22px] font-bold tracking-tight sm:text-2xl">{profile.name}</h1>
      <p className="break-keep text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">{profile.bio}</p>
    </section>
  );
}
