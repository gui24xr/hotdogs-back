"use client"
import { handleOrderAction } from "@/app/actions"
import { Dropdown, Space, } from "antd";
import { MoreOutlined } from "@ant-design/icons";

export default function DropdownOrderMenu({ order }: { order: any }) {
    const actionsToShow = order.actions.filter((action) => action.display)
    const actionsMenuItems = actionsToShow.map((action) => {
      return {
        key: action.name,
        label: ((
          <form action={handleOrderAction} key={action.name}>
            <input type="hidden" name="orderId" value={action.orderId} />
            <input type="hidden" name="actionName" value={action.name} />
            <button
              type="submit"
              className="w-full text-left px-3 py-2 cursor-pointer text-sm border-b border-gray-100 hover:bg-gray-50 last:border-b-0 transition-colors duration-150"
            >
              {orderUIConfig.getActionLabel(action.name)}
            </button>
          </form>
        ))
      }
    })
  
    return (
        <>
            <div className="md:hidden flex justify-end">
                <Dropdown menu={{ items: actionsMenuItems }}>
                    <Space>
                    <span className="text-xs font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-200 text-center truncate max-w-full">Acciones</span>
                        <MoreOutlined className="text-gray-500 hover:text-gray-700 text-lg cursor-pointer" />
                       
                    </Space>
                </Dropdown>
            </div>
            <div className="hidden md:flex flex-row gap-2 flex-wrap">   
                {actionsMenuItems.map((action) => {
                    return (
                        <div key={action.key}>
                            {action.label}
                        </div>
                    )
                })}
            </div>
        </>
    
    );
  };



  
const orderUIConfig = {

    
  
    getActionLabel: (consultationServiceActionName: string) => {
      switch (consultationServiceActionName) {
        case 'ORDER_CONFIRM': return (
        <OrderActionLabel strLabel="Confirmar" strIcon="🍕" />
        );
        case 'ORDER_CANCEL': return (
        <OrderActionLabel strLabel="Cancelar" strIcon="🍕" />
        );
        case 'ORDER_PREPARING': return (
        <OrderActionLabel strLabel="En preparación" strIcon="🍕" />
        );
        case 'ORDER_COMPLETED': return (
            <OrderActionLabel strLabel="Completado" strIcon="🍕" />
        );
        case 'ORDER_ON_THE_WAY': return (
            <OrderActionLabel strLabel="En camino" strIcon="🍕" />
        );
        case 'ORDER_DELIVERED': return (
            <OrderActionLabel strLabel="Entregado" strIcon="🍕" />
        );
        case 'ORDER_CALL_CLIENT': return (
            <OrderActionLabel strLabel="Llamar cliente" strIcon="🍕" />
        );
        case 'ORDER_SEND_MESSAGE_CLIENT': return (
            <OrderActionLabel strLabel="Enviar mensaje cliente" strIcon="🍕" />
        );
      }
    }
  }

  const OrderActionLabel = ({strLabel, strIcon}: {strLabel: string, strIcon: string}) => {
    return (
        <div className="flex flex-row gap-2">
            <span className="text-xs font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-200 text-center truncate max-w-full">
                {strIcon}
            </span>
            <span className="text-xs font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-200 text-center truncate max-w-full">
                {strLabel}
            </span>
        </div>
    )
  }
