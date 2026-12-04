import { Bicycle, Student } from "@/shared/components/illustrations/StudentFigures";

/**
 * Two girls walk ahead while a boy pushes a bicycle with his belongings tied to the rack. Feet
 * sit on the drawn path; figures further along it are slightly smaller. The group stays clear of
 * the palm trunks at x 560 and 604.
 */
export function StudentGroup() {
  return (
    <g>
      <Student
        x={718}
        y={257.4}
        scale={0.9}
        look="girl"
        skin={2}
        bag="fill-tertiary"
        stride={-1}
        arm="forward"
      />
      <Student
        x={684}
        y={259.8}
        scale={0.93}
        look="girl"
        skin={0}
        bag="fill-secondary-fixed"
        stride={1}
        arm="books"
      />
      <Bicycle x={630} y={266.8} load="fill-secondary-fixed" />
      <Student x={644} y={266.6} look="boy" skin={1} bag="fill-coral" stride={1} arm="push" />
    </g>
  );
}
