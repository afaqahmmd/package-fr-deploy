// "use client";

// import { useUsers, useDeleteUser } from "@/hooks/use-users";
// import { Button } from "@/components/ui/button";
// import { Loader2, Trash2 } from "lucide-react";

// export function UsersList() {
//   const { data: users, isLoading, error } = useUsers();
//   const deleteUser = useDeleteUser();

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center p-8">
//         <Loader2 className="h-8 w-8 animate-spin" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center text-destructive p-8">
//         Error loading users: {error.message}
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       <h2 className="text-2xl font-bold">Users</h2>
//       <div className="grid gap-4">
//         {users?.map((user) => (
//           <div
//             key={user.id}
//             className="flex items-center justify-between p-4 border rounded-lg"
//           >
//             <div>
//               <p className="font-semibold">{user.name}</p>
//               <p className="text-sm text-muted-foreground">{user.email}</p>
//             </div>
//             <Button
//               variant="destructive"
//               size="icon"
//               onClick={() => deleteUser.mutate(user.id)}
//               disabled={deleteUser.isPending}
//             >
//               {deleteUser.isPending ? (
//                 <Loader2 className="h-4 w-4 animate-spin" />
//               ) : (
//                 <Trash2 className="h-4 w-4" />
//               )}
//             </Button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
