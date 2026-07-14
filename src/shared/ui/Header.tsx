interface HeaderProps{
  title:string
}

export const Header = ({ title }: HeaderProps) => {
  return(
    <div className="solid border-2 border-black bg-amber-50 w-full">
      <h1 className="text-black">{title}</h1>
    </div>
  )
}