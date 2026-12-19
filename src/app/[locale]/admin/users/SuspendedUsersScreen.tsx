"use client"

import { useQueryClient } from "@tanstack/react-query"
import { Button, ListRow, Result } from "@kojaem/mongmong"
import { getLetterReportFindAllQueryKey } from "@/apis/generated/letter-reports/letter-reports"
import { UserStatus } from "@/apis/generated/model"
import { getUserFindAllQueryKey, useUserFindAll, useUserUpdate } from "@/apis/generated/users/users"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { useErrorMessage } from "@/hooks/useErrorMessage"

export default function SuspendedUsersScreen() {
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const { data: users } = useUserFindAll({ status: UserStatus.inactive })
  const updateUser = useUserUpdate()

  if (!users) return <LoadingScreen />

  const handleActivate = (userId: string) => {
    updateUser.mutate(
      { id: userId, data: { status: UserStatus.active } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getUserFindAllQueryKey() })
          queryClient.invalidateQueries({ queryKey: getLetterReportFindAllQueryKey() })
        }
      }
    )
  }

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="정지한 사용자" />
      {updateUser.error && (
        <p className="text-caption-lg text-text-danger px-[20px]">{getErrorMessage(updateUser.error)}</p>
      )}
      {users.length === 0 ? (
        <Result className="mt-[80px]" title="정지한 사용자가 없어요" />
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <ListRow
                padding="l"
                title={user.nickname ?? "이름 없음"}
                description={`ID ${user.id}`}
                trailingAccessory={
                  <Button
                    size="s"
                    color="brand"
                    variant="weak"
                    disabled={updateUser.isPending}
                    onClick={() => handleActivate(user.id)}
                  >
                    정지 해제
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
