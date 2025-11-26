import { 
  Drawer, 
  DrawerContent, 
  DrawerTrigger, 
  DrawerHeader, 
  DrawerTitle, 
  DrawerDescription, 
  DrawerFooter 
} from '@/components/ui/drawer';

const BasicDrawer = ({ 
  children, 
  isOpen, 
  onOpenChange,
  title,
  description,
  content,
  footer
}) => {
  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>
        {children}
      </DrawerTrigger>
      <DrawerContent className="max-h-[80vh] flex flex-col">
        {(title || description) && (
          <DrawerHeader className="text-left">
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}
        {content && <div className="px-4 pb-4 flex-1 overflow-y-auto">{content}</div>}
        {footer && <DrawerFooter className="p-4 pt-0 flex-shrink-0">{footer}</DrawerFooter>}
      </DrawerContent>
    </Drawer>
  );
};

export default BasicDrawer;