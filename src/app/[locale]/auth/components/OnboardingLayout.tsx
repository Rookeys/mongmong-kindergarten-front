import { ReactNode } from "react"

/**
 * 온보딩(로그인·가입) 화면의 위치를 한곳에서 정한다.
 * 캐릭터 그림은 화면에 고정되고, 슬라이드는 그 위에 겹쳐서 글과 버튼만 바뀐다.
 * 둘 다 이 값을 써야 캐릭터 아래 글 위치가 맞는다.
 */

/** 아래 버튼 자리 높이. 버튼 두 개(56 + 8 + 56)와 아래 여백 20 */
const BUTTON_AREA = "bottom-[140px]"

/** 버튼 자리를 뺀 나머지 가운데에 캐릭터와 글을 둔다 */
export function OnboardingCenter({ children }: { children: ReactNode }) {
  return (
    <div className={`absolute inset-x-0 top-0 ${BUTTON_AREA} flex flex-col items-center justify-center`}>
      {children}
    </div>
  )
}

/** 캐릭터 그림 크기 (그림과 같은 자리를 비워 둘 때도 쓴다) */
export const CHARACTER_SIZE = "size-[200px]"

/** 캐릭터 아래 글 한 줄~세 줄 자리 */
export const TEXT_BOX = "mt-[24px] flex h-[96px] w-full items-center justify-center px-[20px] text-center"

/** 화면 아래 버튼 자리. 디자인시스템 Button(isFullWidth)은 좌우 20px 여백을 스스로 가진다 */
export function OnboardingButtons({ children }: { children: ReactNode }) {
  return <div className="absolute inset-x-0 bottom-0 pb-[20px]">{children}</div>
}
