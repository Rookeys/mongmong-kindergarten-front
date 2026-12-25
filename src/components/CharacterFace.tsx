import CharacterImage from "./CharacterImage"

/** 목록·안내에 쓰는 캐릭터 얼굴 아이콘. TODO: 얼굴 그림을 받기 전까지 임시 캐릭터 그림을 쓴다 (docs/designer-request.md) */
export default function CharacterFace({ size = 30 }: { size?: number }) {
  return <CharacterImage src={null} alt="" size={size} />
}
