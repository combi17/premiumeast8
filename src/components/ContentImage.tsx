import Image, { type ImageProps } from "next/image";

export function ContentImage(props: ImageProps) {
  const privateBucketImage = typeof props.src === "string" && props.src.startsWith("/api/media/");
  return <Image {...props} unoptimized={props.unoptimized || privateBucketImage} />;
}
