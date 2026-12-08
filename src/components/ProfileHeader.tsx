import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <section className="mb-10 text-center sm:mb-12">
      {/* 바깥 링(유리 테두리) + 부드러운 그림자 + 안쪽 하이라이트로 살짝 떠 보이게 */}
      <div className="mx-auto mb-6 w-fit rounded-full bg-white/50 p-1.5 shadow-[0_18px_40px_-14px_rgba(160,82,45,0.45),0_4px_10px_-4px_rgba(160,82,45,0.18)] ring-1 ring-white/70 backdrop-blur-md dark:bg-white/[0.06] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] dark:ring-white/10">
      <div className="relative grid h-[116px] w-[116px] place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#f6c7a6] to-[#e08e64] text-4xl font-semibold text-white after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-6px_14px_rgba(0,0,0,0.08)] sm:h-[128px] sm:w-[128px] sm:text-[40px]">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`${profile.name} 프로필 사진`}
            width={128}
            height={128}
            priority
            // SVG와 외부 URL(placehold.co는 SVG 응답)은 Next 이미지 최적화를 거치지 않음
            unoptimized={profile.photo.endsWith(".svg") || profile.photo.startsWith("http")}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{profile.initials}</span>
        )}
      </div>
      </div>
      <h1 className="mb-2 text-[24px] font-semibold tracking-[-0.02em] sm:text-[26px]">{profile.name}</h1>
      <p className="mx-auto max-w-[36ch] break-keep text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">{profile.bio}</p>
    </section>
  );
}
