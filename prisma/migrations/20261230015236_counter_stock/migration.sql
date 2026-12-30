-- AlterTable
ALTER TABLE `Payment` MODIFY `method` ENUM('CASH', 'COD', 'BANK_TRANSFER') NOT NULL;

-- AlterTable
ALTER TABLE `SalesOrder` MODIFY `customerId` INTEGER NULL,
    MODIFY `shipName` VARCHAR(191) NULL,
    MODIFY `shipPhone` VARCHAR(191) NULL,
    MODIFY `shipAddress` TEXT NULL;

-- CreateTable
CREATE TABLE `StockMovement` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productId` INTEGER NOT NULL,
    `quantity` INTEGER NOT NULL,
    `reason` ENUM('IMPORT', 'SALE', 'RETURN', 'ADJUST') NOT NULL,
    `orderId` INTEGER NULL,
    `note` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `StockMovement_productId_createdAt_idx`(`productId`, `createdAt`),
    INDEX `StockMovement_orderId_idx`(`orderId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `StockMovement` ADD CONSTRAINT `StockMovement_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StockMovement` ADD CONSTRAINT `StockMovement_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `SalesOrder`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- Đơn không phải bán tại quầy thì phải có tên, số điện thoại và địa chỉ giao
ALTER TABLE `SalesOrder` ADD CONSTRAINT `SalesOrder_web_delivery_check`
  CHECK (`source` = 'COUNTER' OR (`shipName` IS NOT NULL AND `shipPhone` IS NOT NULL AND `shipAddress` IS NOT NULL));
ALTER TABLE `StockMovement` ADD CONSTRAINT `StockMovement_quantity_check`
  CHECK (`quantity` <> 0 AND (`reason` <> 'SALE' OR `quantity` < 0) AND (`reason` NOT IN ('IMPORT','RETURN') OR `quantity` > 0));
-- customerId là khoá ngoại nên không đặt CHECK được, phần đó kiểm tra ở code
